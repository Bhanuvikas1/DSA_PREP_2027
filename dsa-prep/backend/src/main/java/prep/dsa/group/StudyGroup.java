package prep.dsa.group;

import java.util.List;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import prep.dsa.progress.StudyResults;

/** A group as its members see it. It never holds an email address. memberId is the id of a member in every group. */
record StudyGroup(long id, String name, String inviteCode, List<Member> members) {

    record Member(int memberId, String name, boolean isAdmin, boolean isMe, StudyResults results) {}

    /** One line in the list of the groups of a user. */
    record Summary(long id, String name, int memberCount, int unreadCount) {}

    /** What someone with the link sees before they join. */
    record Invitation(long groupId, String name, int memberCount, boolean isMember) {}

    record NewGroup(@NotBlank @Size(max = 60) String name, @NotBlank @Size(max = 40) String memberName) {}

    record NewMembership(@NotNull @Pattern(regexp = "[0-9a-f]{32}") String inviteCode, @NotBlank @Size(max = 40) String memberName) {}

    record Created(long id) {}

    record InviteCode(String inviteCode) {}
}
