import { trackFeedback } from './analytics';

export type SentFeedback = { reference: string; email?: string };
type FeedbackFormData = { message: string; email?: string };
type Listener = (feedback: SentFeedback) => void;

/** HubSpot form that emails the sender a receipt. Both ids are public, as in any embedded HubSpot form. */
const RECEIPT_FORM_URL =
  'https://api.hsforms.com/submissions/v3/integration/submit/43411288/38c22491-9674-4dc5-92af-932d28d8c421';

const REFERENCE_LENGTH = 8;

let lastReportId: string | undefined;
let listener: Listener | undefined;

/** Registers the one listener that shows the confirmation. Returns a function that removes it. */
export const onFeedbackSent = (callback: Listener) => {
  listener = callback;
  return () => {
    listener = undefined;
  };
};

/**
 * Sends only the email. The message stays out of HubSpot, and a name would overwrite
 * the one on an existing contact.
 */
const requestReceipt = async (email: string) => {
  try {
    const response = await fetch(RECEIPT_FORM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: [{ objectTypeId: '0-1', name: 'email', value: email }],
        context: { pageName: 'Michigan AFC rules site' },
      }),
    });
    if (!response.ok) console.warn('Feedback receipt was not accepted:', response.status);
  } catch (error) {
    // The report itself has already reached Sentry, so a failed receipt must not look like a failed report.
    console.warn('Feedback receipt could not be requested:', error);
  }
};

/**
 * Runs after Sentry has accepted a report.
 * Sentry's widget calls its success callback twice per report, so repeats of a report are ignored.
 */
export const handleFeedbackSent = ({ message, email }: FeedbackFormData, reportId: string) => {
  if (reportId === lastReportId) return;
  lastReportId = reportId;

  const senderEmail = email?.trim() || undefined;
  trackFeedback(message, reportId);
  if (senderEmail) requestReceipt(senderEmail);
  listener?.({ reference: reportId.slice(0, REFERENCE_LENGTH), email: senderEmail });
};
