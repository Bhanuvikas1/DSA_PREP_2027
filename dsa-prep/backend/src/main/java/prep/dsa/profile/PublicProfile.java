package prep.dsa.profile;

import com.fasterxml.jackson.annotation.JsonUnwrapped;

import prep.dsa.progress.StudyResults;

/** The page of a user who shares it. The fields of the results stand next to the name in the JSON. */
record PublicProfile(String name, String leetcode, @JsonUnwrapped StudyResults results) {}
