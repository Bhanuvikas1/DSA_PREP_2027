package prep.dsa.about;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.web.server.ResponseStatusException;

import prep.dsa.account.AccountService;
import prep.dsa.config.SiteProperties;
import prep.dsa.statistics.VisitRecorder;

@WebMvcTest(AboutController.class)
@EnableConfigurationProperties(SiteProperties.class)
class AboutControllerTest {

    private static final int OWNER = 1;
    private static final int READER = 7;

    @Autowired
    private MockMvc mvc;
    @MockitoBean
    private AboutRepository repository;
    @MockitoBean
    private AccountService accounts;
    @MockitoBean
    private VisitRecorder visits;

    @Test
    void theOwnerCanWriteThePage() throws Exception {
        save(OWNER, "https://example.com/me").andExpect(status().isNoContent());
        verify(repository).save(any());
    }

    @Test
    void nobodyElseCan() throws Exception {
        doThrow(new ResponseStatusException(HttpStatus.FORBIDDEN)).when(accounts).requireOwner(READER);
        save(READER, "").andExpect(status().isForbidden());
        verifyNoInteractions(repository);
    }

    @Test
    void refusesALinkThatRunsAScript() throws Exception {
        save(OWNER, "javascript:alert(1)").andExpect(status().isBadRequest());
        verifyNoInteractions(repository);
    }

    private ResultActions save(int userId, String website) throws Exception {
        return mvc.perform(put("/api/v1/about").requestAttr("userId", userId).contentType(MediaType.APPLICATION_JSON).content("""
                {"name": "Sam", "headline": "", "story": "", "linkedin": "", "github": "", "website": "%s"}""".formatted(website)));
    }
}
