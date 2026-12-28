package prep.dsa.statistics;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/statistics")
class StatisticsController {

    private final StatisticsService service;

    StatisticsController(StatisticsService service) {
        this.service = service;
    }

    @GetMapping
    Statistics get(@RequestAttribute int userId) {
        return service.get(userId);
    }

    @GetMapping("/users")
    List<Statistics.User> listUsers(@RequestAttribute int userId) {
        return service.listUsers(userId);
    }
}
