package prep.dsa.about;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** What the owner of the site says about themselves. Every part can be empty. */
record AboutPage(@NotNull @Size(max = 80) String name,
                 @NotNull @Size(max = 160) String headline,
                 @NotNull @Size(max = 5000) String story,
                 @NotNull @Size(max = 200) @Pattern(regexp = LINK, message = LINK_MESSAGE) String linkedin,
                 @NotNull @Size(max = 200) @Pattern(regexp = LINK, message = LINK_MESSAGE) String github,
                 @NotNull @Size(max = 200) @Pattern(regexp = LINK, message = LINK_MESSAGE) String website) {

    static final AboutPage EMPTY = new AboutPage("", "", "", "", "", "");

    /** Only web addresses, because a link could also start a script. */
    private static final String LINK = "(https://\\S+)?";
    private static final String LINK_MESSAGE = "must start with https://";
}
