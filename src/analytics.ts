import posthog from 'posthog-js';

export type SatisfactionAnswer = 'yes' | 'partly' | 'no';

/** Sends an event to PostHog. Does nothing when analytics is not configured. */
const capture = (event: string, properties: Record<string, string>) => {
  if (posthog.__loaded) {
    posthog.capture(event, properties);
  }
};

export const trackSatisfactionAnswer = (answer: SatisfactionAnswer, view: string, facility: string) =>
  capture('satisfaction_answered', { answer, view, facility });

export const trackSatisfactionComment = (
  comment: string,
  answer: SatisfactionAnswer,
  view: string,
  facility: string
) => capture('satisfaction_commented', { comment, answer, view, facility });

/**
 * Marks this browser as belonging to the JDS team, so its visits can be left out of the results.
 * Open the site once with ?team=on to mark a browser, or ?team=off to undo it.
 */
export const applyTeamFlag = (search: string) => {
  const team = new URLSearchParams(search).get('team');
  if (team === 'on') {
    posthog.register({ is_team: true });
  } else if (team === 'off') {
    posthog.unregister('is_team');
  }
};
