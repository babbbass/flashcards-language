/**
 * Result of the "review settings" action, kept by `useActionState`:
 * - idle: nothing sent yet
 * - saved: the `User` row is updated
 * - invalid: a value the form cannot produce (tampered request), nothing saved
 * - failed: the save itself failed
 */
export type ReviewSettingsState = { status: "idle" | "saved" | "invalid" | "failed" };

export const REVIEW_SETTINGS_INITIAL_STATE: ReviewSettingsState = { status: "idle" };
