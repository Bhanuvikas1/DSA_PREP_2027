package prep.dsa.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

/** Where the site runs. Without an address it belongs to this computer only and has no login. */
@ConfigurationProperties("site")
public record SiteProperties(String address, String signUpCode, String runner) {

    public SiteProperties {
        if (!address.isEmpty() && runner.isEmpty()) {
            throw new IllegalArgumentException("site.runner is missing. On the internet, code must never run next to the site.");
        }
    }

    public boolean isPublic() {
        return !address.isEmpty();
    }
}
