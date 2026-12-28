package prep.dsa.execution;

import java.io.IOException;
import java.util.List;
import java.util.Map;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** Runs programs that users wrote. */
interface ProgramRunner {

    /** files maps names such as Solution.java to their text. seconds is the limit for one test, or for a whole untested program. */
    record Program(@NotNull @Pattern(regexp = "java|python|csharp|c|cpp") String language,
                   @NotNull @Size(max = 8) Map<@NotNull @Pattern(regexp = "[A-Za-z]{1,20}\\.(java|py|cs|c|cpp)") String,
                           @NotNull @Size(max = 200_000) String> files,
                   @NotNull String input, @Min(1) @Max(20) int seconds, boolean tested) {}

    List<Toolchain.Language> languages() throws IOException;

    /** Returns null when the language is not installed. */
    CodeRunner.Report run(Program program) throws IOException;
}
