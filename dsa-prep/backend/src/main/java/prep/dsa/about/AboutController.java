package prep.dsa.about;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import prep.dsa.account.AccountService;

/** The page about the owner of the site. Everyone can read it, also without a login. */
@RestController
@RequestMapping("/api/v1/about")
class AboutController {

    private final AboutRepository repository;
    private final AccountService accounts;

    AboutController(AboutRepository repository, AccountService accounts) {
        this.repository = repository;
        this.accounts = accounts;
    }

    @GetMapping
    AboutPage getAbout() {
        return repository.find();
    }

    @PutMapping
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void putAbout(@RequestAttribute int userId, @Valid @RequestBody AboutPage page) {
        accounts.requireOwner(userId);
        repository.save(page);
    }
}
