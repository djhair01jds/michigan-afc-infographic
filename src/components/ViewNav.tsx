import React from 'react';
import { BookOpen, Scale } from 'lucide-react';
import { totalUpdates } from '../data/manualEditions';
import { View, VIEW_HASHES } from './useHashView';

const views = [
  {
    key: 'rules' as View,
    icon: Scale,
    title: 'November 2025 Rules',
    description: 'What changed in the rules, by facility type',
  },
  {
    key: 'manual' as View,
    icon: BookOpen,
    title: 'Manual Updates',
    description: `${totalUpdates} topics where the state's guidance changed, up to October 2026`,
  },
];

/** Moves between the two parts of the site. Links that leave the site belong in SourceDocuments. */
const ViewNav = ({ current }: { current: View }) => (
  <nav aria-label="Site sections" className="grid grid-cols-2 gap-3 md:gap-4">
    {views.map(({ key, icon: Icon, title, description }) => {
      const isCurrent = key === current;
      return (
        <a
          key={key}
          href={VIEW_HASHES[key]}
          aria-current={isCurrent ? 'page' : undefined}
          className={`rounded-xl border-2 p-3 md:p-5 flex flex-col md:flex-row md:items-center gap-2 md:gap-4 ${
            isCurrent
              ? 'bg-indigo-700 border-indigo-700 text-white shadow-lg'
              : 'bg-white border-indigo-200 text-indigo-900 hover:border-indigo-500'
          }`}
        >
          <Icon className="w-6 h-6 md:w-8 md:h-8 flex-shrink-0" />
          <span>
            <span className="block font-bold md:text-xl">{title}</span>
            <span className={`block text-sm ${isCurrent ? 'text-indigo-100' : 'text-gray-600'}`}>{description}</span>
          </span>
        </a>
      );
    })}
  </nav>
);

export default ViewNav;
