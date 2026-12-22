import React from 'react';
import { printedPageUrl } from '../data/manual';
import { editionsThatChanged } from '../data/manualEditions';
import { DECEMBER_RULE_COUNT, decemberGuidance } from '../data/manualGuidanceDecember2025';

/** The December 2025 edition has nothing to be compared with, so this shows which rules it gave guidance on. */
const DecemberGuidance = ({ manualUrl }: { manualUrl: string }) => (
  <div className="space-y-3">
    <p className="text-gray-700">
      It lists {DECEMBER_RULE_COUNT} rules and gives guidance on these {decemberGuidance.length}. Each rule opens the
      December manual at that page. Where a later edition changed the guidance, use the link beside the rule to see how.
    </p>
    <ul className="divide-y divide-gray-200 border-2 border-gray-200 rounded-lg">
      {decemberGuidance.map(({ rule, title, page }) => (
        <li key={rule} className="px-4 py-3 md:flex md:items-baseline md:justify-between md:gap-4">
          <a
            href={printedPageUrl(manualUrl, page)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:text-blue-900 underline"
          >
            {rule}, {title}, p. {page}
          </a>
          <span className="flex flex-wrap gap-2 mt-2 md:mt-0 md:flex-shrink-0">
            {editionsThatChanged(rule).map(({ id, name, hash }) => (
              <a
                key={id}
                href={hash}
                className="bg-indigo-100 text-indigo-900 hover:bg-indigo-200 px-3 py-1 rounded-full text-sm font-semibold"
              >
                Changed {name}
              </a>
            ))}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

export default DecemberGuidance;
