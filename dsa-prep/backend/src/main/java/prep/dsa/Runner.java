package prep.dsa;

import java.io.IOException;
import java.util.List;
import java.util.Map;

/** Runs programs that users wrote. */
interface Runner {

    /** files maps names such as Solution.java to their text. seconds is the limit for one test, or for a whole untested program. */
    record Program(String language, Map<String, String> files, String input, int seconds, boolean tested) {}

    List<Toolchain.Language> languages() throws IOException;

    /** Returns null when the language is not installed. */
    CodeRunner.Report run(Program program) throws IOException;
}
