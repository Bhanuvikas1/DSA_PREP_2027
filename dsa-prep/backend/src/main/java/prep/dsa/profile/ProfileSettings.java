package prep.dsa.profile;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/**
 * What a user decides about their public page. handle is its address, and leetcode is a user name there or empty.
 * Others see the page only while isPublic is true.
 */
record ProfileSettings(@NotNull @Size(min = 3, max = 20) @Pattern(regexp = "[a-z0-9]+(-[a-z0-9]+)*",
                               message = "can have small letters, digits and single hyphens between them") String handle,
                       @NotBlank @Size(max = 60) String name,
                       @NotNull @Pattern(regexp = "[A-Za-z0-9_.-]{0,40}", message = "is not a LeetCode user name") String leetcode,
                       boolean isPublic) {}
