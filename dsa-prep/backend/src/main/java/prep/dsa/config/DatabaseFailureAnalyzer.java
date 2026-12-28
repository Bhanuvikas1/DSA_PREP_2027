package prep.dsa.config;

import java.sql.SQLException;

import org.springframework.boot.diagnostics.AbstractFailureAnalyzer;
import org.springframework.boot.diagnostics.FailureAnalysis;

/** Turns a failed first connection into a short message instead of a long stack trace. */
class DatabaseFailureAnalyzer extends AbstractFailureAnalyzer<SQLException> {

    private static final int ACCESS_DENIED = 1045;
    private static final int ACCESS_DENIED_NO_PASSWORD_LOGIN = 1698; // root on many Linux installs
    private static final int ACCESS_DENIED_TO_DATABASE = 1044;

    @Override
    protected FailureAnalysis analyze(Throwable rootFailure, SQLException cause) {
        String action = switch (cause.getErrorCode()) {
            case ACCESS_DENIED -> "Check spring.datasource.username and spring.datasource.password in "
                    + "application.properties, in the folder you started the site from.";
            case ACCESS_DENIED_NO_PASSWORD_LOGIN, ACCESS_DENIED_TO_DATABASE -> "This MySQL user cannot be used here. "
                    + "Follow \"Use a separate MySQL user\" in README.md.";
            default -> "Check that MySQL is running and that the host and port in spring.datasource.url are right.";
        };
        return new FailureAnalysis("MySQL said: " + cause.getMessage(), action, cause);
    }
}
