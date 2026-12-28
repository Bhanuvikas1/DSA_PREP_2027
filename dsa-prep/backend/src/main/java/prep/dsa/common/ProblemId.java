package prep.dsa.common;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import jakarta.validation.ReportAsSingleViolation;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

/**
 * The id of a problem: a LeetCode number such as 146, n and a day for a question written for the plan such as n12,
 * u and a number for a problem that a user wrote such as u8,
 * or c, a contest and a place for a contest problem such as c7-2.
 */
@NotNull
@Pattern(regexp = ProblemId.FORMAT)
@ReportAsSingleViolation
@Constraint(validatedBy = {})
@Documented
@Target({ElementType.PARAMETER, ElementType.FIELD, ElementType.RECORD_COMPONENT})
@Retention(RetentionPolicy.RUNTIME)
public @interface ProblemId {

    String FORMAT = "([nu]?\\d{1,5}|c\\d{1,2}-[123])";

    String message() default "must be a known problem id";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
