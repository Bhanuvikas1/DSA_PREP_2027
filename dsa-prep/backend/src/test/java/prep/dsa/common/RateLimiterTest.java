package prep.dsa.common;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class RateLimiterTest {

    @Test
    void refusesMoreThanTheLimitForOneKey() {
        RateLimiter limiter = new RateLimiter(2, 60_000);
        assertThat(limiter.allows("a")).isTrue();
        assertThat(limiter.allows("a")).isTrue();
        assertThat(limiter.allows("a")).isFalse();
        assertThat(limiter.allows("b")).isTrue();
    }

    @Test
    void startsAgainAfterForget() {
        RateLimiter limiter = new RateLimiter(1, 60_000);
        limiter.allows("a");
        limiter.forget("a");
        assertThat(limiter.allows("a")).isTrue();
    }
}
