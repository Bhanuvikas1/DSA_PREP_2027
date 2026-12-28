package prep.dsa.execution;

import java.io.IOException;
import java.util.List;

import org.springframework.boot.autoconfigure.condition.ConditionalOnExpression;
import org.springframework.stereotype.Component;

/** Runs programs directly on this computer. Only for the site without login, which nobody else can open. */
@Component
@ConditionalOnExpression("'${site.address}'.isEmpty()")
class LocalProgramRunner implements ProgramRunner {

    /** Looks again on every call, so a language that was just installed shows up. */
    @Override
    public List<Toolchain.Language> languages() {
        return Toolchain.IDS.parallelStream().map(Toolchain::find).toList();
    }

    @Override
    public CodeRunner.Report run(Program program) throws IOException {
        return CodeRunner.run(program);
    }
}
