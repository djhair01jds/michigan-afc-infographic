import React, { useState } from 'react';
import { BookOpen, Mail } from 'lucide-react';
import { manualPageUrl, printedPageUrl } from '../data/manual';
import { rulesetLinks } from '../data/rulePages';
import { CURRENT_EDITION, EditionId, ManualEdition, manualEditions, previousEdition } from '../data/manualEditions';
import { ManualQuote, ManualUpdate } from '../data/manualUpdateTypes';
import DecemberGuidance from './DecemberGuidance';
import EditionNav from './EditionNav';
import RuleLinks from './RuleLinks';

const CONTACT_EMAIL = 'hello@jirehdigitalsolutions.com';

const linkClasses = 'text-blue-700 hover:text-blue-900 underline';

const Quote = ({ heading, quote, edition }: { heading: string; quote: ManualQuote; edition: ManualEdition }) => (
  <div className="bg-gray-50 rounded-lg p-4 border border-gray-300">
    <div className="font-semibold text-gray-700 mb-2">{heading}</div>
    <blockquote className="text-gray-700">“{quote.quote}”</blockquote>
    <div className="text-sm mt-2 space-y-1">
      <a
        href={printedPageUrl(edition.url, quote.page)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${linkClasses} block`}
      >
        {quote.section}, p. {quote.page}
      </a>
      {quote.currentPage && (
        <a
          href={manualPageUrl(quote.currentPage)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkClasses} block`}
        >
          Same wording in the {CURRENT_EDITION.name} manual, p. {quote.currentPage}
        </a>
      )}
    </div>
  </div>
);

const UpdateDetails = ({ update, edition }: { update: ManualUpdate; edition: ManualEdition }) => {
  const previous = previousEdition(edition.id);

  return (
    <div className="px-4 md:px-6 pb-6 space-y-5">
      <div className={`grid items-start gap-4 ${update.before ? 'md:grid-cols-2' : ''}`}>
        {update.before && previous && (
          <Quote heading={`${previous.name} manual`} quote={update.before} edition={previous} />
        )}
        <div className="space-y-4">
          {update.after.map((quote) => (
            <Quote
              key={quote.quote}
              heading={`${update.before ? '' : 'New in the '}${edition.name} manual`}
              quote={quote}
              edition={edition}
            />
          ))}
        </div>
      </div>

      {update.lists?.map((list) => (
        <div key={list.heading}>
          <h4 className="font-semibold text-gray-800 mb-2">{list.heading}</h4>
          <ul className="list-disc pl-5 space-y-1 text-gray-700">
            {list.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}

      <div className="bg-indigo-50 rounded-lg p-4">
        <h4 className="font-semibold text-indigo-900 mb-2">Key points</h4>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          {update.keyElements.map((element) => (
            <li key={element.text}>
              {element.label && <strong>{element.label}: </strong>}
              {element.text}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-gray-800">Read the rule</h4>
        <RuleLinks links={rulesetLinks(update.rule)} />
      </div>

      {update.note && <p className="text-sm text-gray-700">{update.note}</p>}
    </div>
  );
};

const EditionIntro = ({ edition }: { edition: ManualEdition }) => {
  const previous = previousEdition(edition.id);
  const isCurrent = edition.id === CURRENT_EDITION.id;

  return (
    <div className="space-y-2 text-gray-700">
      <p>
        LARA dated this edition of its{' '}
        <a href={edition.url} target="_blank" rel="noopener noreferrer" className={linkClasses}>
          AFC Technical Assistance Manual
        </a>{' '}
        {edition.date}.{' '}
        {previous
          ? `The rules themselves did not change. These are the ${edition.updates.length} topics where the state's guidance about them did, compared with the ${previous.name} edition. Small corrections and link changes are left out.`
          : 'It is the earliest edition we have found for the November 2025 rules, so there is no earlier one to compare it with.'}
      </p>
      {previous && !isCurrent && (
        <p>
          <strong>Still current:</strong> every passage quoted from this edition appears word for word in the {CURRENT_EDITION.name}{' '}
          manual, and each one links to its page there.
        </p>
      )}
      {previous && (
        <p>
          <strong>About “Must”:</strong> in the key points, “Must” and “Must not” can come from the rule itself or from LARA's
          guidance about it. Read the linked rule to see which.
        </p>
      )}
      {edition.note && <p>{edition.note}</p>}
    </div>
  );
};

interface ManualUpdatesProps {
  editionId?: EditionId;
  onOpen?: () => void;
}

/** The changes to LARA's guidance, one edition at a time, independent of the selected facility type. */
const ManualUpdates = ({ editionId = CURRENT_EDITION.id, onOpen }: ManualUpdatesProps) => {
  const [openId, setOpenId] = useState<string | null>(null);
  const edition = manualEditions.find(({ id }) => id === editionId) ?? CURRENT_EDITION;

  return (
    <section
      aria-labelledby="manual-updates-heading"
      className="bg-white border-2 border-indigo-300 rounded-xl p-4 md:p-6 space-y-4"
    >
      <EditionNav current={edition.id} />
      <h2 id="manual-updates-heading" className="text-2xl font-bold text-indigo-900 flex items-center gap-3">
        <BookOpen className="w-7 h-7 flex-shrink-0" />
        {edition.name} Manual {edition.updates.length > 0 ? 'Updates' : 'Guidance'}
      </h2>
      <EditionIntro edition={edition} />

      {edition.id === 'december-2025' && <DecemberGuidance manualUrl={edition.url} />}

      <div className="space-y-3">
        {edition.updates.map((update) => {
          const isOpen = openId === update.id;
          return (
            <div key={update.id} className="border-2 border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => {
                  setOpenId(isOpen ? null : update.id);
                  onOpen?.();
                }}
                aria-expanded={isOpen}
                aria-controls={`${update.id}-details`}
                className="w-full p-4 md:p-6 text-left hover:bg-gray-50 transition-colors flex items-start justify-between gap-4"
              >
                <span className="space-y-2 block">
                  <span className="flex items-center gap-3 flex-wrap">
                    <span className="text-lg font-bold text-gray-900">{update.title}</span>
                    <span className="bg-indigo-100 text-indigo-900 px-3 py-1 rounded-full text-sm font-semibold">
                      {update.change}
                    </span>
                  </span>
                  <span className="block text-gray-700">{update.summary}</span>
                  <span className="block text-sm text-gray-600">
                    {update.rule} · Applies to: {update.appliesTo}
                  </span>
                </span>
                <span aria-hidden="true" className="bg-gray-100 p-2 rounded-lg">
                  {isOpen ? '▲' : '▼'}
                </span>
              </button>
              <div id={`${update.id}-details`}>{isOpen && <UpdateDetails update={update} edition={edition} />}</div>
            </div>
          );
        })}
      </div>

      <div className="bg-indigo-50 rounded-lg p-4 flex items-start gap-3">
        <Mail className="w-5 h-5 text-indigo-700 flex-shrink-0 mt-1" />
        <p className="text-indigo-900">
          Which {edition.updates.length > 0 ? 'of these changes' : 'part of this guidance'} is hardest for your home? Tell us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline hover:text-indigo-700 break-words">
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
};

export default ManualUpdates;
