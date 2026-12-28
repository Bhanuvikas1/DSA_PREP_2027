package prep.dsa;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;
import org.springframework.context.event.EventListener;

@SpringBootApplication
@ConfigurationPropertiesScan
public class DsaPrepApplication {

    private static final Logger log = LoggerFactory.getLogger(DsaPrepApplication.class);

    public static void main(String[] args) {
        SpringApplication.run(DsaPrepApplication.class, args);
    }

    @EventListener
    void ready(ApplicationReadyEvent event) {
        String port = event.getApplicationContext().getEnvironment().getProperty("local.server.port");
        log.info("Ready. Open http://localhost:{} in your browser. Press Ctrl+C here to stop.", port);
    }
}
