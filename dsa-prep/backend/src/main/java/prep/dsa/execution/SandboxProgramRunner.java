package prep.dsa.execution;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpRequest.BodyPublishers;
import java.net.http.HttpResponse;
import java.net.http.HttpResponse.BodyHandlers;
import java.time.Duration;
import java.util.List;

import org.springframework.boot.autoconfigure.condition.ConditionalOnExpression;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

import tools.jackson.databind.json.JsonMapper;

import prep.dsa.config.SiteProperties;

/** Hands programs to the SandboxServer, which gives each one its own locked container. */
@Component
@ConditionalOnExpression("!'${site.address}'.isEmpty()")
class SandboxProgramRunner implements ProgramRunner {

    private static final JsonMapper JSON = JsonMapper.builder().build();

    private final HttpClient client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build();
    private final URI address;
    private volatile List<Toolchain.Language> languages;

    SandboxProgramRunner(SiteProperties site) {
        this.address = URI.create(site.runner());
    }

    @Override
    public List<Toolchain.Language> languages() throws IOException {
        if (languages == null) { // they only change with a new version of the site
            languages = List.of(JSON.readValue(send(HttpRequest.newBuilder(address.resolve("/languages"))),
                    Toolchain.Language[].class));
        }
        return languages;
    }

    @Override
    public CodeRunner.Report run(Program program) throws IOException {
        return JSON.readValue(send(HttpRequest.newBuilder(address.resolve("/run"))
                .POST(BodyPublishers.ofByteArray(JSON.writeValueAsBytes(program)))), CodeRunner.Report.class);
    }

    private byte[] send(HttpRequest.Builder request) throws IOException {
        HttpResponse<byte[]> response;
        try {
            response = client.send(request.timeout(Duration.ofMinutes(3)).build(), BodyHandlers.ofByteArray());
        } catch (IOException e) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "the runner did not answer", e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IOException("interrupted", e);
        }
        if (response.statusCode() != 200) {
            throw new ResponseStatusException(HttpStatus.valueOf(response.statusCode()), "the runner refused the program");
        }
        return response.body();
    }
}
