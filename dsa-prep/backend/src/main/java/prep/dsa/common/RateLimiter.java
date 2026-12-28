package prep.dsa.common;

import java.util.HashMap;
import java.util.Map;

/** Allows a number of actions per key within a time. It lives in memory, so a restart sets it back. */
public final class RateLimiter {

    private static final int MANY_KEYS = 10_000;

    private record Count(long since, int number) {}

    private final int most;
    private final long millis;
    private final Map<String, Count> counts = new HashMap<>();

    public RateLimiter(int most, long millis) {
        this.most = most;
        this.millis = millis;
    }

    /** Counts one action. Returns false when there were too many. */
    public synchronized boolean allows(String key) {
        long now = System.currentTimeMillis();
        if (counts.size() > MANY_KEYS) {
            counts.values().removeIf(c -> now - c.since() > millis);
        }
        Count count = counts.merge(key, new Count(now, 1),
                (old, first) -> now - old.since() > millis ? first : new Count(old.since(), old.number() + 1));
        return count.number() <= most;
    }

    public synchronized void forget(String key) {
        counts.remove(key);
    }
}
