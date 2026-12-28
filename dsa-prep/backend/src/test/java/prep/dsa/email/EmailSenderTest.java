package prep.dsa.email;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.io.IOException;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.atomic.AtomicReference;

import com.sun.net.httpserver.HttpServer;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class EmailSenderTest {

    private final AtomicReference<String> received = new AtomicReference<>();
    private HttpServer service;
    private int answer = 200;

    @BeforeEach
    void startAFakeService() throws IOException {
        service = HttpServer.create(new InetSocketAddress(InetAddress.getLoopbackAddress(), 0), 0);
        service.createContext("/emails", exchange -> {
            received.set(exchange.getRequestHeaders().getFirst("Authorization") + " "
                    + new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8));
            exchange.sendResponseHeaders(answer, -1);
            exchange.close();
        });
        service.start();
    }

    @AfterEach
    void stop() {
        service.stop(0);
    }

    @Test
    void sendsWhatTheServiceExpects() throws IOException {
        sender("key").send("ada@example.com", "Hello", "One \"line\"");
        assertThat(received.get()).startsWith("Bearer key ")
                .contains("\"from\":\"Prep <hi@prep.example>\"", "\"to\":[\"ada@example.com\"]", "\"subject\":\"Hello\"",
                        "\"text\":\"One \\\"line\\\"\"");
    }

    @Test
    void reportsARefusedEmail() {
        answer = 403;
        assertThatThrownBy(() -> sender("key").send("ada@example.com", "Hello", "Text")).isInstanceOf(IOException.class)
                .hasMessageContaining("403");
    }

    @Test
    void sendsNothingWithoutAKey() throws IOException {
        sender("").send("ada@example.com", "Hello", "Text");
        assertThat(received.get()).isNull();
    }

    private EmailSender sender(String key) {
        String url = "http://" + service.getAddress().getHostString() + ":" + service.getAddress().getPort() + "/emails";
        return new EmailSender(new EmailProperties(url, key, "Prep <hi@prep.example>"));
    }
}
