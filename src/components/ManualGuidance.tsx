import React from 'react';
import { BookOpen } from 'lucide-react';
import { GuidanceTopic, MANUAL_EDITION, manualGuidance, manualPageUrl } from '../data/manual';

/** LARA's guidance for one rule card, each point linked to its page in the manual. */
const ManualGuidance = ({ topic }: { topic: GuidanceTopic }) => (
  <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
    <h4 className="font-semibold text-blue-900 mb-1 flex items-center gap-2">
      <BookOpen className="w-5 h-5 flex-shrink-0" />
      What the state's manual adds
    </h4>
    <p className="text-xs text-gray-600 mb-3">
      Summarized from LARA's Technical Assistance Manual, revised {MANUAL_EDITION}
    </p>
    <ul className="space-y-3">
      {manualGuidance[topic].map((point) => (
        <li key={point.text} className="text-gray-700">
          <span className="font-semibold">{point.kind}: </span>
          {point.text}{' '}
          <a
            href={manualPageUrl(point.page)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:text-blue-900 underline text-sm whitespace-nowrap"
          >
            Manual p. {point.page}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default ManualGuidance;
