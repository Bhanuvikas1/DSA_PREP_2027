package prep.dsa.account;

import java.time.Duration;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;

import org.springframework.http.ResponseCookie;

/** The cookie that keeps a browser logged in. Scripts can't read it, and it is only sent over HTTPS. */
public final class LoginCookie {

    static final Duration LIFE = Duration.ofDays(30);
    private static final String NAME = "__Host-login"; // with this prefix, browsers refuse it from any other site

    private LoginCookie() {}

    static ResponseCookie of(String token) {
        return build(token, LIFE);
    }

    static ResponseCookie none() {
        return build("", Duration.ZERO);
    }

    /** Returns null when there is none. */
    public static String read(HttpServletRequest request) {
        if (request.getCookies() != null) {
            for (Cookie cookie : request.getCookies()) {
                if (cookie.getName().equals(NAME)) {
                    return cookie.getValue();
                }
            }
        }
        return null;
    }

    private static ResponseCookie build(String token, Duration life) {
        return ResponseCookie.from(NAME, token).httpOnly(true).secure(true).sameSite("Lax").path("/").maxAge(life).build();
    }
}
