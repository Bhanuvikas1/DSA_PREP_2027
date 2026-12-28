package prep.dsa.security;

import java.io.IOException;
import java.util.Set;
import java.util.regex.Pattern;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import prep.dsa.account.AccountService;
import prep.dsa.account.LoginCookie;
import prep.dsa.config.SiteProperties;
import prep.dsa.statistics.VisitRecorder;

/**
 * Decides who may call the API, and names the user of each request in its "userId" attribute.
 * Only the site's own pages may call it, so another website that is open in the same browser can do nothing.
 * On the internet a login is needed too. On your own computer everything belongs to user 1.
 */
@Component
class AccessFilter extends OncePerRequestFilter {

    private static final int LOCAL_USER = 1;
    private static final Set<String> LOCAL_NAMES = Set.of("localhost", "127.0.0.1", "[::1]");
    /** What someone without a login may do. */
    private static final Set<String> OPEN = Set.of("GET /api/v1/about", "GET /api/v1/account", "POST /api/v1/account",
            "POST /api/v1/account/email-codes",
            "POST /api/v1/account/password-reset", "POST /api/v1/session");
    /** The pages that users share. Each user decides whether theirs is on. */
    private static final Pattern PUBLIC_PROFILE = Pattern.compile("GET /api/v1/profiles/[a-z0-9-]{3,20}");

    private final SiteProperties site;
    private final AccountService accounts;
    private final VisitRecorder visits;

    AccessFilter(SiteProperties site, AccountService accounts, VisitRecorder visits) {
        this.site = site;
        this.accounts = accounts;
        this.visits = visits;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        // The servlet path is the decoded address that the controllers see, so no spelling of /api gets past this.
        if (!request.getServletPath().startsWith("/api")) {
            chain.doFilter(request, response);
            return;
        }
        // The Host check stops a foreign domain name that was pointed at this computer.
        boolean knownName = site.isPublic() ? site.address().equals(request.getServerName())
                : LOCAL_NAMES.contains(request.getServerName());
        if (!knownName || !isOwnPage(request)) {
            response.sendError(HttpServletResponse.SC_FORBIDDEN);
            return;
        }
        Integer userId = site.isPublic() ? accounts.findUserId(LoginCookie.read(request)) : Integer.valueOf(LOCAL_USER);
        if (userId == null && !isOpen(request.getMethod() + " " + request.getServletPath())) {
            response.sendError(HttpServletResponse.SC_UNAUTHORIZED);
            return;
        }
        if (userId != null) {
            visits.record(userId);
        }
        request.setAttribute("userId", userId);
        chain.doFilter(request, response);
    }

    private static boolean isOpen(String call) {
        return OPEN.contains(call) || PUBLIC_PROFILE.matcher(call).matches();
    }

    /** Browsers add Origin to every request that changes something, and to every request from another site. */
    private boolean isOwnPage(HttpServletRequest request) {
        String origin = request.getHeader("Origin");
        if (origin == null) {
            return request.getMethod().equals("GET") || request.getHeader("Sec-Fetch-Site") == null;
        }
        return origin.equals((site.isPublic() ? "https://" : "http://") + request.getHeader("Host")); // the Host is checked above
    }
}
