package prep.dsa.submission;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import prep.dsa.account.AccountService;
import prep.dsa.config.SiteProperties;
import prep.dsa.statistics.VisitRecorder;

@WebMvcTest(SubmissionController.class)
@EnableConfigurationProperties(SiteProperties.class)
class SubmissionControllerTest {

    private static final int LOCAL_USER = 1;
    private static final Submission STORED = new Submission(9, "1", "java", "class Solution {}", 5, 5, 1_000);

    @Autowired
    private MockMvc mvc;
    @MockitoBean
    private SubmissionService service;
    @MockitoBean
    private AccountService accounts;
    @MockitoBean
    private VisitRecorder visits;

    @Test
    void listsTheSubmissionsOfAProblem() throws Exception {
        when(service.list(LOCAL_USER, "1")).thenReturn(List.of(STORED));
        mvc.perform(get("/api/v1/submissions").requestAttr("userId", LOCAL_USER).param("problemId", "1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].code").value("class Solution {}"));
    }

    @Test
    void answersWithTheStoredSubmission() throws Exception {
        when(service.submit(eq(LOCAL_USER), any())).thenReturn(STORED);
        mvc.perform(post("/api/v1/submissions").requestAttr("userId", LOCAL_USER).contentType(MediaType.APPLICATION_JSON).content("""
                        {"problemId": "1", "language": "java", "code": "class Solution {}", "passed": 5, "total": 5}"""))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(9));
    }

    @Test
    void refusesAnUnknownLanguage() throws Exception {
        mvc.perform(post("/api/v1/submissions").requestAttr("userId", LOCAL_USER).contentType(MediaType.APPLICATION_JSON).content("""
                        {"problemId": "1", "language": "cobol", "code": "x", "passed": 5, "total": 5}"""))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.detail").exists());
        verifyNoInteractions(service);
    }
}
