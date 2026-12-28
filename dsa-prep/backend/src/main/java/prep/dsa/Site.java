package prep.dsa;

import org.springframework.boot.context.properties.ConfigurationProperties;

/** Where the site runs. Without an address it belongs to this computer only and has no login. */
@ConfigurationProperties("site")
record Site(String address, String signUpCode, String runner) {

    Site {
        if (!address.isEmpty() && runner.isEmpty()) {
            throw new IllegalArgumentException("site.runner is missing. On the internet, code must never run next to the site.");
        }
    }

    boolean isPublic() {
        return !address.isEmpty();
    }
}
