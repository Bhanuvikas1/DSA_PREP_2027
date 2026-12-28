package prep.dsa.execution;

import java.io.IOException;

import tools.jackson.databind.json.JsonMapper;

/**
 * The program inside a locked container. It reads one ProgramRunner.Program, runs it, prints the report and ends.
 * With the word "languages" it prints the list of languages instead.
 */
public final class SandboxMain {

    private SandboxMain() {}

    public static void main(String[] args) throws IOException {
        JsonMapper json = JsonMapper.builder().build();
        Object answer = args.length > 0 && args[0].equals("languages")
                ? Toolchain.IDS.stream().map(Toolchain::find).toList()
                : CodeRunner.run(json.readValue(System.in, ProgramRunner.Program.class));
        System.out.write(json.writeValueAsBytes(answer));
        System.out.flush();
        System.exit(0); // a thread that still reads the output of a stopped program must not keep this open
    }
}
