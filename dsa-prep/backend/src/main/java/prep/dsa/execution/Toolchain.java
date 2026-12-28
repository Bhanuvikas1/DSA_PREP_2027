package prep.dsa.execution;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;

import javax.tools.ToolProvider;

/** Finds the compilers and interpreters on this computer, and knows how each one is called. */
final class Toolchain {

    /** version is null when the language is not installed. note is a limit the user should know about. */
    record Language(String id, String version, String note) {}

    /** How to build and start a program in its own folder. compile is empty when there is nothing to build. */
    record Commands(List<String> compile, List<String> run) {}

    static final List<String> IDS = List.of("java", "python", "csharp", "c", "cpp");

    private static final boolean WINDOWS = File.separatorChar == '\\';
    private static final String PROGRAM = WINDOWS ? "prog.exe" : "prog";
    /** Part of every Windows since version 8, but it only knows the C# of 2012. */
    private static final Path WINDOWS_CSC = Path.of(
            String.valueOf(System.getenv("SystemRoot")), "Microsoft.NET", "Framework64", "v4.0.30319", "csc.exe");

    private record Dotnet(String version, Path sdk, Path references) {}
    private record Tool(List<String> command, String version) {}

    private Toolchain() {}

    static Language find(String id) {
        return switch (id) {
            case "java" -> new Language(id,
                    ToolProvider.getSystemJavaCompiler() == null ? null : System.getProperty("java.version"), null);
            case "python" -> of(id, python());
            case "c" -> of(id, cCompiler());
            case "cpp" -> of(id, cppCompiler());
            case "csharp" -> {
                Dotnet dotnet = dotnet();
                if (dotnet != null) {
                    yield new Language(id, ".NET " + dotnet.version(), null);
                }
                yield hasWindowsCsc()
                        ? new Language(id, "C# 5, part of Windows",
                                "This compiler comes with Windows and only knows C# 5. Install the .NET SDK for newer C#.")
                        : new Language(id, null, null);
            }
            default -> throw new IllegalArgumentException(id);
        };
    }

    /** Returns null when the language is not installed. The folder already holds the source files. */
    static Commands commands(String id, Path folder) throws IOException {
        switch (id) {
            case "java":
                // Compiled inside this process, see CodeRunner
                String java = Path.of(System.getProperty("java.home"), "bin", "java").toString();
                return new Commands(List.of(), List.of(java, "-Xmx512m", "-XX:+UseSerialGC", "-cp", ".", "Main"));
            case "python": {
                Tool tool = python();
                return tool == null ? null : new Commands(List.of(), with(tool.command(), "-X", "utf8", "main.py"));
            }
            case "c": {
                Tool tool = cCompiler();
                return tool == null ? null : compiled(tool, "-std=c11", "main.c");
            }
            case "cpp": {
                Tool tool = cppCompiler();
                return tool == null ? null : compiled(tool, "-std=c++17", "main.cpp");
            }
            case "csharp":
                return csharp(folder);
            default:
                throw new IllegalArgumentException(id);
        }
    }

    private static Commands compiled(Tool tool, String standard, String source) {
        List<String> compile = with(tool.command(), standard, "-O2", "-w", "-o", PROGRAM, source, "-lm");
        if (WINDOWS) {
            compile.add("-Wl,--stack,67108864"); // Windows gives a program 1 MB, too little for deep recursion
        }
        return new Commands(compile, List.of(Path.of(".").resolve(PROGRAM).toString()));
    }

    private static Commands csharp(Path folder) throws IOException {
        Dotnet dotnet = dotnet();
        if (dotnet == null) {
            return hasWindowsCsc()
                    ? new Commands(List.of(WINDOWS_CSC.toString(), "/nologo", "/optimize", "/out:prog.exe",
                            "Solution.cs", "Main.cs"), List.of("prog.exe"))
                    : null;
        }
        // Calling the compiler directly takes about a second. "dotnet build" would take several.
        List<String> options = new ArrayList<>(List.of("/nologo", "/optimize", "/nowarn:CS8632", "/out:prog.dll"));
        try (Stream<Path> files = Files.list(dotnet.references())) {
            files.filter(f -> f.toString().endsWith(".dll")).forEach(f -> options.add("/reference:\"" + f + "\""));
        }
        options.addAll(List.of("Solution.cs", "Main.cs"));
        Files.write(folder.resolve("build.rsp"), options);
        String major = dotnet.version().substring(0, dotnet.version().indexOf('.'));
        Files.writeString(folder.resolve("prog.runtimeconfig.json"), """
                {"runtimeOptions": {"framework": {"name": "Microsoft.NETCore.App", "version": "%s.0.0"}}}
                """.formatted(major));
        Path compiler = dotnet.sdk().resolve(Path.of("Roslyn", "bincore", "csc.dll"));
        return new Commands(List.of("dotnet", compiler.toString(), "/noconfig", "@build.rsp"),
                List.of("dotnet", "prog.dll"));
    }

    /** The newest .NET SDK, or null. */
    private static Dotnet dotnet() {
        String list = output(List.of("dotnet", "--list-sdks")); // lines such as: 8.0.134 [/usr/lib/dotnet/sdk]
        if (list == null) {
            return null;
        }
        Dotnet newest = null;
        for (String line : list.lines().filter(l -> l.matches("\\d+\\.\\d+\\.\\d+\\S* \\[.+]")).toList()) {
            String version = line.substring(0, line.indexOf(' '));
            Path sdks = Path.of(line.substring(line.indexOf('[') + 1, line.length() - 1));
            Path packs = sdks.resolveSibling("packs").resolve("Microsoft.NETCore.App.Ref");
            String major = version.substring(0, version.indexOf('.') + 1);
            Path references = child(packs, major);
            references = references == null ? null : child(references.resolve("ref"), "net");
            if (references != null) {
                newest = new Dotnet(version, sdks.resolve(version), references); // the list is sorted by version
            }
        }
        return newest;
    }

    private static Path child(Path folder, String prefix) {
        try (Stream<Path> children = Files.list(folder)) {
            return children.filter(c -> c.getFileName().toString().startsWith(prefix)).max(Path::compareTo).orElse(null);
        } catch (IOException e) {
            return null;
        }
    }

    private static boolean hasWindowsCsc() {
        return WINDOWS && Files.isRegularFile(WINDOWS_CSC);
    }

    private static Tool python() {
        // On Windows, "python" can be a stub that only opens the Store, so the answer must name a version.
        for (List<String> command : List.of(List.of("python3"), List.of("python"), List.of("py", "-3"))) {
            String answer = output(with(command, "--version"));
            if (answer != null && answer.startsWith("Python 3")) {
                return new Tool(command, answer.strip());
            }
        }
        return null;
    }

    private static Tool cCompiler() {
        return firstOf("gcc", "clang");
    }

    private static Tool cppCompiler() {
        return firstOf("g++", "clang++");
    }

    private static Tool firstOf(String... names) {
        for (String name : names) {
            String answer = output(List.of(name, "--version"));
            if (answer != null && !answer.isBlank()) {
                return new Tool(List.of(name), answer.lines().findFirst().orElse(name));
            }
        }
        return null;
    }

    private static Language of(String id, Tool tool) {
        return new Language(id, tool == null ? null : tool.version(), null);
    }

    private static List<String> with(List<String> command, String... more) {
        List<String> all = new ArrayList<>(command);
        all.addAll(List.of(more));
        return all;
    }

    /** What a command prints, or null when it does not exist or fails. */
    private static String output(List<String> command) {
        try {
            CodeRunner.Finished finished = CodeRunner.execute(command, Path.of("."), 10);
            return finished.exitCode() == 0 ? finished.output() : null;
        } catch (IOException e) {
            return null;
        }
    }
}
