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

let lastReportId: string | undefined;

/**
 * Copies a feedback message to PostHog, which posts it in Slack.
 * The sender's name and email are left out on purpose: they stay in Sentry.
 * Sentry's widget calls its success callback twice per report, so repeats of a report are ignored.
 */
export const trackFeedback = (message: string, reportId: string) => {
  if (reportId === lastReportId) return;
  lastReportId = reportId;
  capture('feedback_submitted', { message, report_id: reportId });
};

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
