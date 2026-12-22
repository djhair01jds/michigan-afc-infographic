import React from 'react';
import { EditionId, manualEditions } from '../data/manualEditions';

/** Switches between editions of the manual. Each edition has its own hash, so it can be shared. */
const EditionNav = ({ current }: { current: EditionId }) => (
  <nav aria-label="Manual editions" className="grid grid-cols-2 md:grid-cols-4 gap-2">
    {manualEditions.map(({ id, name, hash, updates }) => {
      const isCurrent = id === current;
      return (
        <a
          key={id}
          href={hash}
          aria-current={isCurrent ? 'page' : undefined}
          className={`rounded-lg border-2 px-3 py-2 text-center ${
            isCurrent
              ? 'bg-indigo-100 border-indigo-600 text-indigo-900'
              : 'bg-white border-gray-200 text-gray-800 hover:border-indigo-400'
          }`}
        >
          <span className="block font-semibold">{name}</span>
          <span className="block text-sm text-gray-700">
            {updates.length > 0 ? `${updates.length} changes` : 'First edition found'}
          </span>
        </a>
      );
    })}
  </nav>
);

export default EditionNav;
