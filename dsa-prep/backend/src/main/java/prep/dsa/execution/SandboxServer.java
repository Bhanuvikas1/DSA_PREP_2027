package prep.dsa.execution;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.Executors;
import java.util.concurrent.Semaphore;
import java.util.concurrent.TimeUnit;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

/**
 * Starts a new locked container for each program: no network, no rights, no files of the server, little memory,
 * and a time limit. Only the site can reach this server. It is a program of its own, because whoever may start
 * containers controls the whole machine, and the site itself must not have that power.
 */
public final class SandboxServer {

    private static final int PORT = 8091;
    private static final int MAX_INPUT = 16_000_000;
    private static final int MAX_ANSWER = 16_000_000;
    private static final int MAX_SECONDS = 100;
    private static final int WAIT_SECONDS = 40;

    private static final String IMAGE = setting("SANDBOX_IMAGE", "dsa-prep-sandbox");
    /** runsc is gVisor, which also keeps programs away from the kernel of the server. */
    private static final String RUNTIME = setting("SANDBOX_RUNTIME", "runc");
    private static final Semaphore FREE = new Semaphore(Integer.parseInt(setting("SANDBOX_COUNT", "1")), true);

    private SandboxServer() {}

    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
        server.setExecutor(Executors.newFixedThreadPool(16));
        server.createContext("/run", exchange -> answer(exchange, List.of()));
        server.createContext("/languages", exchange -> answer(exchange, List.of("languages")));
        server.start();
        System.out.println("Runner is ready");
    }

    private static void answer(HttpExchange exchange, List<String> arguments) throws IOException {
        try (exchange) {
            byte[] program = exchange.getRequestBody().readNBytes(MAX_INPUT + 1);
            if (program.length > MAX_INPUT) {
                exchange.sendResponseHeaders(413, -1);
            } else if (!FREE.tryAcquire(WAIT_SECONDS, TimeUnit.SECONDS)) {
                exchange.sendResponseHeaders(503, -1);
            } else {
                byte[] report;
                try {
                    report = runContainer(program, arguments);
                } finally {
                    FREE.release();
                }
                exchange.sendResponseHeaders(report == null ? 504 : 200, report == null ? -1 : report.length);
                if (report != null) {
                    exchange.getResponseBody().write(report);
                }
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    /** Returns null when the program used up its memory or time, together with everything around it. */
    private static byte[] runContainer(byte[] program, List<String> arguments) throws IOException, InterruptedException {
        String name = "dsa-run-" + UUID.randomUUID();
        List<String> command = new ArrayList<>(List.of("docker", "run", "--rm", "-i", "--name", name,
                "--runtime", RUNTIME, "--network", "none", "--read-only", "--tmpfs", "/tmp:exec,mode=1777,size=128m",
                "--memory", "768m", "--memory-swap", "768m", "--cpus", "1", "--pids-limit", "200",
                "--ulimit", "nofile=512", "--ulimit", "core=0", "--cap-drop", "ALL",
                "--security-opt", "no-new-privileges", "--user", "10001:10001", "--log-driver", "none", IMAGE));
        command.addAll(arguments);
        Process process = new ProcessBuilder(command).redirectError(ProcessBuilder.Redirect.INHERIT).start();
        try {
            byte[][] answer = new byte[1][];
            Thread reader = start(() -> answer[0] = read(process.getInputStream()));
            start(() -> write(process.getOutputStream(), program));
            reader.join(TimeUnit.SECONDS.toMillis(MAX_SECONDS));
            boolean ended = process.waitFor(reader.isAlive() ? 0 : 5, TimeUnit.SECONDS);
            return ended && process.exitValue() == 0 ? answer[0] : null;
        } finally {
            if (process.isAlive()) {
                new ProcessBuilder("docker", "kill", name).redirectErrorStream(true)
                        .redirectOutput(ProcessBuilder.Redirect.DISCARD).start().waitFor(20, TimeUnit.SECONDS);
                process.destroyForcibly();
            }
        }
    }

    private static byte[] read(InputStream in) {
        ByteArrayOutputStream all = new ByteArrayOutputStream();
        try (in) {
            byte[] part = new byte[65536];
            for (int n; (n = in.read(part)) > 0 && all.size() <= MAX_ANSWER;) {
                all.write(part, 0, n);
            }
            return all.size() > MAX_ANSWER ? null : all.toByteArray();
        } catch (IOException e) {
            return null;
        }
    }

    private static void write(OutputStream out, byte[] program) {
        try (out) {
            out.write(program);
        } catch (IOException e) {
            // the container ended early, and its answer tells why
        }
    }

    private static Thread start(Runnable work) {
        Thread thread = new Thread(work);
        thread.setDaemon(true);
        thread.start();
        return thread;
    }

    private static String setting(String name, String usual) {
        String value = System.getenv(name);
        return value == null || value.isEmpty() ? usual : value;
    }
}
