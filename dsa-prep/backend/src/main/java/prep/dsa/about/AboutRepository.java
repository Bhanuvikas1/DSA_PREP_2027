package prep.dsa.about;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
class AboutRepository {

    private final JdbcClient jdbc;

    AboutRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    AboutPage find() {
        return jdbc.sql("SELECT name, headline, story, linkedin, github, website FROM about_page WHERE id = 1")
                .query(AboutPage.class).optional().orElse(AboutPage.EMPTY);
    }

    void save(AboutPage page) {
        jdbc.sql("REPLACE INTO about_page (id, name, headline, story, linkedin, github, website) VALUES (1, ?, ?, ?, ?, ?, ?)")
                .params(page.name(), page.headline(), page.story(), page.linkedin(), page.github(), page.website()).update();
    }
}
