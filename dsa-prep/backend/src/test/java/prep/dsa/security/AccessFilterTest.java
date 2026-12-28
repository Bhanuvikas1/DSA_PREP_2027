package prep.dsa.security;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockFilterChain;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;

import prep.dsa.account.AccountService;
import prep.dsa.config.SiteProperties;

class AccessFilterTest {

    private static final SiteProperties LOCAL = new SiteProperties("", "", "");
    private static final SiteProperties PUBLIC = new SiteProperties("prep.example", "", "runner");

    private final AccountService accounts = mock();

    @Test
    void letsTheOwnPageInOnThisComputer() throws Exception {
        MockHttpServletRequest request = request("POST", "/api/v1/code-runs", "localhost:8090");
        request.addHeader("Origin", "http://localhost:8090");
        assertThat(statusOf(LOCAL, request)).isEqualTo(200);
        assertThat(request.getAttribute("userId")).isEqualTo(1);
    }

    @Test
    void refusesAnotherWebsite() throws Exception {
        MockHttpServletRequest request = request("POST", "/api/v1/code-runs", "localhost:8090");
        request.addHeader("Origin", "https://evil.example");
        assertThat(statusOf(LOCAL, request)).isEqualTo(403);
    }

    @Test
    void refusesAForeignNameForThisComputer() throws Exception {
        assertThat(statusOf(LOCAL, request("GET", "/api/v1/progress", "evil.example"))).isEqualTo(403);
    }

    @Test
    void needsALoginOnTheInternet() throws Exception {
        when(accounts.findUserId(any())).thenReturn(null);
        assertThat(statusOf(PUBLIC, request("GET", "/api/v1/progress", "prep.example"))).isEqualTo(401);
        assertThat(statusOf(PUBLIC, request("GET", "/api/v1/account", "prep.example"))).isEqualTo(200);
    }

    private int statusOf(SiteProperties site, MockHttpServletRequest request) throws Exception {
        MockHttpServletResponse response = new MockHttpServletResponse();
        new AccessFilter(site, accounts).doFilter(request, response, new MockFilterChain());
        return response.getStatus();
    }

    private static MockHttpServletRequest request(String method, String path, String host) {
        MockHttpServletRequest request = new MockHttpServletRequest(method, path);
        request.setServletPath(path);
        request.setServerName(host.split(":")[0]);
        request.addHeader("Host", host);
        return request;
    }
}
