package prep.dsa.statistics;

import java.io.IOException;
import java.lang.management.ManagementFactory;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Comparator;
import java.util.Optional;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Stream;

import org.springframework.stereotype.Component;

import prep.dsa.config.SiteProperties;

/**
 * Reads how the server is doing. In a container, Linux still shows the disk, memory and load of the whole server here.
 * Windows and macOS have no /proc, so those numbers are missing there.
 */
@Component
class ServerHealth {

    private static final Path PROC = Path.of("/proc");

    private final String backups;

    ServerHealth(SiteProperties site) {
        this.backups = site.backups();
    }

    Statistics.Server read(long databaseSize) {
        var disk = Path.of("").toAbsolutePath().getRoot().toFile();
        String memory = readProc("meminfo");
        Double uptime = number(readProc("uptime"), "^([\\d.]+)");
        return new Statistics.Server(disk.getTotalSpace(), disk.getUsableSpace(),
                kilobytes(memory, "MemTotal"), kilobytes(memory, "MemAvailable"),
                number(readProc("loadavg"), "^[\\d.]+ ([\\d.]+)"), Runtime.getRuntime().availableProcessors(),
                uptime == null ? null : System.currentTimeMillis() - (long) (uptime * 1000),
                ManagementFactory.getRuntimeMXBean().getStartTime(), databaseSize,
                !backups.isEmpty(), findLastBackup());
    }

    /** Returns null when there is no finished copy. backup.sh names the files. */
    private Statistics.Backup findLastBackup() {
        if (backups.isEmpty()) {
            return null;
        }
        try (Stream<Path> files = Files.list(Path.of(backups))) {
            Optional<Path> last = files.filter(file -> file.getFileName().toString().endsWith(".sql.gz"))
                    .max(Comparator.comparing(file -> file.getFileName().toString()));
            return last.isEmpty() ? null
                    : new Statistics.Backup(Files.getLastModifiedTime(last.get()).toMillis(), Files.size(last.get()));
        } catch (IOException e) {
            return null;
        }
    }

    private static Long kilobytes(String memory, String name) {
        Double value = number(memory, "(?m)^" + name + ":\\s+(\\d+) kB");
        return value == null ? null : value.longValue() * 1024;
    }

    private static Double number(String text, String pattern) {
        Matcher matcher = Pattern.compile(pattern).matcher(text);
        return matcher.find() ? Double.valueOf(matcher.group(1)) : null;
    }

    private static String readProc(String name) {
        try {
            return Files.readString(PROC.resolve(name));
        } catch (IOException e) {
            return "";
        }
    }
}
