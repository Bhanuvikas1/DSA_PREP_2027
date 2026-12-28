package prep.dsa.execution;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.StringWriter;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;
import java.util.stream.Stream;

import javax.tools.JavaCompiler;
import javax.tools.StandardJavaFileManager;
import javax.tools.ToolProvider;

/**
 * Builds and runs a program that the user wrote. It runs as an ordinary program with the rights of this one,
 * in a new folder that is deleted afterwards. On the internet, this class only works inside a locked container.
 *
 * The program reads all tests from its input. It prints "@@ready" once, and "@@result" with the answer after each test.
 * Everything else it prints belongs to the test that was running.
 */
final class CodeRunner {

    record Result(String value, long millis, String printed) {}

    /** status is finished, timeout, crashed, output or build. printed is what the program wrote after the last result. */
    record Report(String status, List<Result> results, String printed, String errors) {}

    record Finished(int exitCode, String output) {}

    private static final int BUILD_SECONDS = 60;
    private static final int START_SECONDS = 30;
    private static final int MAX_OUTPUT = 4_000_000;
    private static final int MAX_SHOWN = 20_000;
    private static final String READY = "@@ready";
    private static final String RESULT = "@@result ";

    private CodeRunner() {}

    /** Returns null when the language is not installed. */
    static Report run(ProgramRunner.Program program) throws IOException {
        String language = program.language();
        Path folder = Files.createTempDirectory("dsa-prep-");
        try {
            for (Map.Entry<String, String> file : program.files().entrySet()) {
                Files.writeString(folder.resolve(file.getKey()), file.getValue());
            }
            Path inputFile = Files.writeString(folder.resolve("input.txt"), program.input());
            Toolchain.Commands commands = Toolchain.commands(language, folder);
            if (commands == null || (language.equals("java") && ToolProvider.getSystemJavaCompiler() == null)) {
                return null;
            }
            String buildErrors = language.equals("java") ? compileJava(folder) : build(commands.compile(), folder);
            if (buildErrors != null) {
                return new Report("build", List.of(), "", shorten(withoutFolder(buildErrors, folder)));
            }
            Report report = watch(start(commands.run(), folder, inputFile), program.seconds(),
                    program.tested() ? START_SECONDS : program.seconds());
            return new Report(report.status(), report.results(), report.printed(), withoutFolder(report.errors(), folder));
        } finally {
            delete(folder);
        }
    }

    /** Runs a command to its end. Its errors are part of the output. */
    static Finished execute(List<String> command, Path folder, int seconds) throws IOException {
        Process process = builder(command, folder).redirectErrorStream(true).start();
        process.getOutputStream().close();
        Collector output = new Collector(process.getInputStream());
        try {
            boolean ended = process.waitFor(seconds, TimeUnit.SECONDS);
            if (!ended) {
                stop(process);
            }
            output.join(2000);
            return new Finished(ended ? process.exitValue() : -1, output.text());
        } catch (InterruptedException e) {
            stop(process);
            Thread.currentThread().interrupt();
            throw new IOException("interrupted", e);
        }
    }

    private static String build(List<String> command, Path folder) throws IOException {
        if (command.isEmpty()) {
            return null;
        }
        Finished finished = execute(command, folder, BUILD_SECONDS);
        return finished.exitCode() == 0 ? null : finished.output();
    }

    private static String compileJava(Path folder) throws IOException {
        JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();
        StringWriter messages = new StringWriter();
        try (StandardJavaFileManager manager = compiler.getStandardFileManager(null, null, StandardCharsets.UTF_8);
                Stream<Path> files = Files.list(folder)) {
            List<Path> sources = files.filter(f -> f.toString().endsWith(".java")).sorted().toList();
            List<String> options = List.of("-proc:none", "-nowarn", "-cp", folder.toString(), "-d", folder.toString());
            boolean ok = compiler.getTask(messages, manager, null, options, null, manager.getJavaFileObjectsFromPaths(sources)).call();
            return ok ? null : messages.toString();
        }
    }

    private static Process start(List<String> command, Path folder, Path input) throws IOException {
        List<String> full = new ArrayList<>(command);
        Path program = folder.resolve(command.get(0)).normalize();
        if (Files.isRegularFile(program)) {
            full.set(0, program.toString());
        }
        return builder(full, folder).redirectInput(input.toFile()).start();
    }

    private static ProcessBuilder builder(List<String> command, Path folder) {
        ProcessBuilder builder = new ProcessBuilder(command).directory(folder.toFile());
        // Java would print a line about these, which looks like an error of the program.
        builder.environment().keySet().removeAll(List.of("JAVA_TOOL_OPTIONS", "_JAVA_OPTIONS"));
        builder.environment().put("DOTNET_NOLOGO", "1");
        builder.environment().put("DOTNET_CLI_TELEMETRY_OPTOUT", "1");
        return builder;
    }

    private static Report watch(Process process, int secondsPerTest, int secondsToStart) throws IOException {
        Collector errors = new Collector(process.getErrorStream());
        ResultReader reader = new ResultReader(process.getInputStream());
        try {
            String status = null;
            while (status == null) {
                reader.join(20);
                long limit = TimeUnit.SECONDS.toNanos(reader.isReady() ? secondsPerTest : secondsToStart);
                if (reader.isTooLong()) {
                    status = "output";
                } else if (!reader.isAlive()) {
                    boolean ended = process.waitFor(2, TimeUnit.SECONDS);
                    status = ended && process.exitValue() == 0 ? "finished" : "crashed";
                } else if (System.nanoTime() - reader.lastResultAt() > limit) {
                    status = "timeout";
                }
            }
            stop(process);
            reader.join(2000);
            errors.join(2000);
            return new Report(status, reader.results(), reader.rest(), shorten(errors.text()));
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IOException("interrupted", e);
        } finally {
            stop(process);
        }
    }

    private static void stop(Process process) {
        process.descendants().forEach(ProcessHandle::destroyForcibly);
        process.destroyForcibly();
    }

    private static void delete(Path folder) {
        // Windows can hold the program file for a moment after it ends.
        for (int attempt = 0; attempt < 5 && Files.exists(folder); attempt++) {
            try (Stream<Path> files = Files.walk(folder)) {
                files.sorted(Comparator.reverseOrder()).forEach(f -> f.toFile().delete());
                if (Files.exists(folder)) {
                    Thread.sleep(200);
                }
            } catch (IOException e) {
                return; // the system's own clean-up of temporary files removes it
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                return;
            }
        }
    }

    /** Turns the full path of a file into its name, because the user does not know the folder. */
    private static String withoutFolder(String text, Path folder) {
        return text.replace(folder + folder.getFileSystem().getSeparator(), "");
    }

    private static String shorten(String text) {
        return text.length() <= MAX_SHOWN ? text : text.substring(0, MAX_SHOWN) + "\n… (cut here)";
    }

    /** Reads a stream to its end, so that the program never waits, and keeps the first part. */
    private static final class Collector extends Thread {
        private final InputStream in;
        private final StringBuffer text = new StringBuffer();

        Collector(InputStream in) {
            this.in = in;
            setDaemon(true);
            start();
        }

        @Override
        public void run() {
            try (InputStreamReader reader = new InputStreamReader(in, StandardCharsets.UTF_8)) {
                char[] part = new char[8192];
                for (int n; (n = reader.read(part)) > 0;) {
                    if (text.length() <= MAX_SHOWN) {
                        text.append(part, 0, n);
                    }
                }
            } catch (IOException e) {
                // the program was stopped
            }
        }

        String text() {
            return text.toString();
        }
    }

    /** Splits the output of a program into its results. */
    private static final class ResultReader extends Thread {
        private final InputStream in;
        private final List<Result> results = new ArrayList<>();
        private final StringBuilder printed = new StringBuilder();
        private volatile long lastResultAt = System.nanoTime();
        private volatile boolean ready;
        private volatile boolean tooLong;

        ResultReader(InputStream in) {
            this.in = in;
            setDaemon(true);
            start();
        }

        @Override
        public void run() {
            long total = 0;
            StringBuilder line = new StringBuilder();
            try (BufferedReader reader = new BufferedReader(new InputStreamReader(in, StandardCharsets.UTF_8))) {
                for (int c; (c = reader.read()) >= 0;) {
                    if (++total > MAX_OUTPUT) {
                        tooLong = true;
                        break;
                    }
                    if (c == '\n') {
                        take(line.toString());
                        line.setLength(0);
                    } else if (c != '\r') {
                        line.append((char) c);
                    }
                }
            } catch (IOException e) {
                // the program was stopped
            }
            take(line.toString());
        }

        private synchronized void take(String line) {
            if (line.equals(READY)) {
                ready = true;
                lastResultAt = System.nanoTime();
            } else if (line.startsWith(RESULT)) {
                long now = System.nanoTime();
                results.add(new Result(line.substring(RESULT.length()),
                        TimeUnit.NANOSECONDS.toMillis(now - lastResultAt), rest()));
                printed.setLength(0);
                lastResultAt = now;
            } else if (printed.length() <= MAX_SHOWN && (!line.isEmpty() || printed.length() > 0)) {
                printed.append(line).append('\n');
            }
        }

        synchronized List<Result> results() {
            return List.copyOf(results);
        }

        synchronized String rest() {
            return shorten(printed.toString().stripTrailing());
        }

        long lastResultAt() {
            return lastResultAt;
        }

        boolean isReady() {
            return ready;
        }

        boolean isTooLong() {
            return tooLong;
        }
    }
}
