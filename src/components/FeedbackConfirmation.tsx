import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle, X } from 'lucide-react';
import { SentFeedback, onFeedbackSent } from '../feedback';

/** Confirms that feedback arrived and says what happens next. Stays until the visitor closes it. */
const FeedbackConfirmation = () => {
  const [feedback, setFeedback] = useState<SentFeedback | null>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => onFeedbackSent(setFeedback), []);

  useEffect(() => {
    if (feedback) panelRef.current?.focus();
  }, [feedback]);

  if (!feedback) return null;

  return (
    <section
      ref={panelRef}
      tabIndex={-1}
      aria-labelledby="feedback-confirmation-heading"
      onKeyDown={(event) => event.key === 'Escape' && setFeedback(null)}
      className="fixed inset-x-4 bottom-20 sm:left-auto sm:right-4 sm:w-96 z-50 bg-white border-2 border-green-700 rounded-xl shadow-xl p-5"
    >
      <div className="flex items-start gap-3">
        <CheckCircle className="w-6 h-6 text-green-700 shrink-0" aria-hidden="true" />
        <div className="flex-1 min-w-0 space-y-2 text-gray-700">
          <h2 id="feedback-confirmation-heading" className="text-lg font-bold text-gray-900">
            We received your feedback
          </h2>
          {feedback.email ? (
            <p className="break-words">
              We'll email our decision to <strong>{feedback.email}</strong> within 5 business days.
            </p>
          ) : (
            <p>A person reads every message. You didn't leave an email, so we can't send you a reply.</p>
          )}
          <p className="text-sm">Reference: {feedback.reference}</p>
        </div>
        <button
          type="button"
          onClick={() => setFeedback(null)}
          aria-label="Close confirmation"
          className="p-2 -m-2 rounded-lg text-gray-600 hover:bg-gray-100"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};

export default FeedbackConfirmation;
