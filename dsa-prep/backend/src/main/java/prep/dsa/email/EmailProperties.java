package prep.dsa.email;

import org.springframework.boot.context.properties.ConfigurationProperties;

/** The email service that the site uses. The defaults are for Resend. Without a key, emails are written to the log. */
@ConfigurationProperties("email")
public record EmailProperties(String apiUrl, String apiKey, String from) {

    public EmailProperties {
        if (!apiKey.isEmpty() && from.isEmpty()) {
            throw new IllegalArgumentException("email.from is missing. It is the address that the emails come from.");
        }
    }
}
