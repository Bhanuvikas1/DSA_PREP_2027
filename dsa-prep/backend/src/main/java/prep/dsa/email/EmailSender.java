package prep.dsa.email;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpRequest.BodyPublishers;
import java.net.http.HttpResponse;
import java.net.http.HttpResponse.BodyHandlers;
import java.time.Duration;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import tools.jackson.databind.json.JsonMapper;

/** Sends emails through the web API of an email service, because hosting companies often block the ports for normal email. */
@Component
public class EmailSender {

    /** The fields that the service expects. */
    private record Email(String from, List<String> to, String subject, String text) {}

    private static final Logger log = LoggerFactory.getLogger(EmailSender.class);
    private static final JsonMapper JSON = JsonMapper.builder().build();

    private final HttpClient client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build();
    private final EmailProperties properties;

    EmailSender(EmailProperties properties) {
        this.properties = properties;
    }

    /** Returns when the service has accepted the email. Throws an exception with the reason when it refuses. */
    public void send(String to, String subject, String text) throws IOException {
        if (properties.apiKey().isEmpty()) {
            log.warn("There is no key for the email service, so this email was not sent.\nTo: {}\nSubject: {}\n{}", to, subject, text);
            return;
        }
        HttpRequest request = HttpRequest.newBuilder(URI.create(properties.apiUrl()))
                .timeout(Duration.ofSeconds(15))
                .header("Authorization", "Bearer " + properties.apiKey())
                .header("Content-Type", "application/json")
                .header("User-Agent", "dsa-prep") // Resend refuses requests without one
                .POST(BodyPublishers.ofByteArray(JSON.writeValueAsBytes(new Email(properties.from(), List.of(to), subject, text))))
                .build();
        try {
            HttpResponse<String> response = client.send(request, BodyHandlers.ofString());
            if (response.statusCode() / 100 != 2) {
                throw new IOException("The email service answered " + response.statusCode() + ": " + response.body());
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IOException("interrupted", e);
        }
    }
}
