package prep.dsa;

import java.io.IOException;
import java.util.Set;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

/**
 * Accepts API calls only from this site's own pages. The site has no login and can run code, so another website
 * that is open in the same browser must not be able to call it.
 */
@Component
class LocalOnlyFilter extends OncePerRequestFilter {

    private static final Set<String> LOCAL_NAMES = Set.of("localhost", "127.0.0.1", "[::1]");

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return !request.getRequestURI().startsWith("/api");
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        // The Host check stops a foreign domain name that was pointed at this computer.
        if (!LOCAL_NAMES.contains(request.getServerName()) || !isOwnPage(request)) {
            response.sendError(HttpServletResponse.SC_FORBIDDEN);
            return;
        }
        chain.doFilter(request, response);
    }

    /** Browsers add Origin to every request that changes something, and to every request from another site. */
    private static boolean isOwnPage(HttpServletRequest request) {
        String origin = request.getHeader("Origin");
        if (origin == null) {
            return request.getMethod().equals("GET") || request.getHeader("Sec-Fetch-Site") == null;
        }
        return origin.equals("http://" + request.getHeader("Host")); // the Host is checked above
    }
}
