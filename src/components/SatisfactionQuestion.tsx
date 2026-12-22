import React, { useState } from 'react';
import { SatisfactionAnswer, trackSatisfactionAnswer, trackSatisfactionComment } from '../analytics';

const ANSWERS: { value: SatisfactionAnswer; label: string }[] = [
  { value: 'yes', label: 'Yes' },
  { value: 'partly', label: 'Partly' },
  { value: 'no', label: 'No' },
];

const COMMENT_MAX_LENGTH = 500;

/** Asks whether the visitor found what they needed, then offers one optional comment. */
const SatisfactionQuestion = ({ view, facility }: { view: string; facility: string }) => {
  const [answer, setAnswer] = useState<SatisfactionAnswer | null>(null);
  const [comment, setComment] = useState('');
  const [isCommentSent, setIsCommentSent] = useState(false);

  const chooseAnswer = (value: SatisfactionAnswer) => {
    setAnswer(value);
    trackSatisfactionAnswer(value, view, facility);
  };

  const sendComment = (event: React.FormEvent) => {
    event.preventDefault();
    if (!answer || !comment.trim()) return;
    trackSatisfactionComment(comment.trim(), answer, view, facility);
    setIsCommentSent(true);
  };

  return (
    <section
      aria-labelledby="satisfaction-heading"
      className="bg-white border-2 border-gray-200 rounded-xl p-4 md:p-6 space-y-4"
    >
      <h2 id="satisfaction-heading" className="text-lg font-bold text-gray-900">
        Did you find what you needed?
      </h2>

      {!answer && (
        <div className="flex flex-wrap gap-3">
          {ANSWERS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => chooseAnswer(value)}
              className="px-6 py-3 rounded-lg border-2 border-gray-300 font-semibold text-gray-800 hover:border-blue-600 hover:bg-blue-50"
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <p role="status" className="text-gray-700">
        {answer && (isCommentSent ? 'Thank you. Your comment was sent.' : 'Thank you for your answer.')}
      </p>

      {answer && !isCommentSent && (
        <form onSubmit={sendComment} className="space-y-3">
          <label htmlFor="satisfaction-comment" className="block font-semibold text-gray-800">
            What were you looking for? (optional)
          </label>
          <p id="satisfaction-comment-hint" className="text-sm text-gray-600">
            Please don't include resident names or details.
          </p>
          <textarea
            id="satisfaction-comment"
            aria-describedby="satisfaction-comment-hint"
            rows={3}
            maxLength={COMMENT_MAX_LENGTH}
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            className="w-full rounded-lg border-2 border-gray-300 p-3 text-gray-900"
          />
          <button
            type="submit"
            disabled={!comment.trim()}
            className="px-6 py-3 rounded-lg bg-blue-700 font-semibold text-white hover:bg-blue-800 disabled:bg-gray-200 disabled:text-gray-600"
          >
            Send comment
          </button>
        </form>
      )}
    </section>
  );
};

export default SatisfactionQuestion;
