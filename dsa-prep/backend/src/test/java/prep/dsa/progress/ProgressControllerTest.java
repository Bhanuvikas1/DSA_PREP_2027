package prep.dsa.progress;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.dao.DataAccessResourceFailureException;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import prep.dsa.account.AccountService;
import prep.dsa.config.SiteProperties;
import prep.dsa.statistics.VisitRecorder;

@WebMvcTest(ProgressController.class)
@EnableConfigurationProperties(SiteProperties.class)
class ProgressControllerTest {

    private static final int LOCAL_USER = 1;
    private static final String RESULT = "{\"status\": \"solved\", \"confidence\": 4, \"ratedAt\": 1000, \"reps\": 1}";

    @Autowired
    private MockMvc mvc;
    @MockitoBean
    private ProgressService service;
    @MockitoBean
    private AccountService accounts;
    @MockitoBean
    private VisitRecorder visits;

    @Test
    void savesAProblemResult() throws Exception {
        mvc.perform(put("/api/v1/problem-results/217").requestAttr("userId", LOCAL_USER).contentType(MediaType.APPLICATION_JSON).content(RESULT))
                .andExpect(status().isNoContent());
        verify(service).saveProblemResult(eq(LOCAL_USER), eq("217"), any());
    }

    @Test
    void resetsOnlyTheProgressOfTheUser() throws Exception {
        mvc.perform(delete("/api/v1/progress").requestAttr("userId", LOCAL_USER)).andExpect(status().isNoContent());
        verify(service).reset(LOCAL_USER);
    }

    @ParameterizedTest
    @CsvSource({"problem-results/x!", "study-days/0", "study-days/101", "contest-attempts/30", "code-drafts/1.cobol"})
    void refusesAnAddressThatDoesNotExist(String path) throws Exception {
        mvc.perform(put("/api/v1/" + path).requestAttr("userId", LOCAL_USER).contentType(MediaType.APPLICATION_JSON).content(RESULT))
                .andExpect(status().isBadRequest());
        verifyNoInteractions(service);
    }

    @Test
    void saysSoWhenMySqlDoesNotAnswer() throws Exception {
        doThrow(new DataAccessResourceFailureException("down")).when(service).saveProblemResult(eq(LOCAL_USER), any(), any());
        mvc.perform(put("/api/v1/problem-results/217").requestAttr("userId", LOCAL_USER).contentType(MediaType.APPLICATION_JSON).content(RESULT))
                .andExpect(status().isServiceUnavailable())
                .andExpect(jsonPath("$.detail").value("MySQL did not answer. Check that it is running."));
    }
}
