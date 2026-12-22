import React from 'react';
import { ExternalLink } from 'lucide-react';
import { KEY_HIGHLIGHTS_URL, LAST_CHECKED, MANUAL_URL, RULESET_URL } from '../data/manual';

const documents = [
  { label: 'Ruleset (Nov 2025)', url: RULESET_URL },
  { label: 'Key Highlights', url: KEY_HIGHLIGHTS_URL },
  { label: 'Technical Assistance Manual (Oct 2026)', url: MANUAL_URL },
];

/** The official LARA documents behind the site, and when its content was last checked against them. Every link here opens a PDF in a new tab. */
const SourceDocuments = () => (
  <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-gray-700">
    <span className="font-semibold">Official LARA documents (PDF):</span>
    {documents.map(({ label, url }) => (
      <a
        key={label}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 underline hover:text-blue-700"
      >
        {label}
        <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" aria-label="opens in a new tab" />
      </a>
    ))}
    <span className="w-full text-center text-gray-600">Last checked against LARA's rules and manual: {LAST_CHECKED}</span>
  </div>
);

export default SourceDocuments;
