package prep.dsa.profile;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;

import prep.dsa.account.AccountService;
import prep.dsa.config.SiteProperties;
import prep.dsa.statistics.VisitRecorder;

@WebMvcTest(ProfileController.class)
@EnableConfigurationProperties(SiteProperties.class)
class ProfileControllerTest {

    private static final int USER = 7;

    @Autowired
    private MockMvc mvc;
    @MockitoBean
    private ProfileRepository repository;
    @MockitoBean
    private AccountService accounts;
    @MockitoBean
    private VisitRecorder visits;

    @Test
    void savesTheSettingsOfTheUser() throws Exception {
        save("sam-lee", "sam_codes").andExpect(status().isNoContent());
        verify(repository).saveSettings(USER, new ProfileSettings("sam-lee", "Sam", "sam_codes", true));
    }

    @ParameterizedTest
    @CsvSource({"ab, sam", "Sam, sam", "-sam, sam", "sam/lee, sam", "sam, https://evil.example"})
    void refusesAnAddressOrUserNameOfAnotherForm(String handle, String leetcode) throws Exception {
        save(handle, leetcode).andExpect(status().isBadRequest());
        verifyNoInteractions(repository);
    }

    @Test
    void refusesTheAddressOfSomeoneElse() throws Exception {
        doThrow(new DuplicateKeyException("handle")).when(repository).saveSettings(anyInt(), any());
        save("sam", "").andExpect(status().isConflict());
    }

    @Test
    void hidesAPageThatIsOffOrMissing() throws Exception {
        when(repository.findPublic(eq("sam"), anyLong())).thenReturn(Optional.empty());
        mvc.perform(get("/api/v1/profiles/sam").requestAttr("userId", USER)).andExpect(status().isNotFound())
                .andExpect(jsonPath("$.detail").exists());
    }

    private ResultActions save(String handle, String leetcode) throws Exception {
        return mvc.perform(put("/api/v1/profile").requestAttr("userId", USER).contentType(MediaType.APPLICATION_JSON).content("""
                {"handle": "%s", "name": "Sam", "leetcode": "%s", "isPublic": true}""".formatted(handle, leetcode)));
    }
}
