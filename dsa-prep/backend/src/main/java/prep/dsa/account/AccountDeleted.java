package prep.dsa.account;

/** Published after everything of a user was deleted, and before the deletion is final. */
public record AccountDeleted(int userId) {}
