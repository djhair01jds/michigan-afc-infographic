import React, { useState } from 'react';
import { BookOpen, Mail } from 'lucide-react';
import { MANUAL_EDITION, MANUAL_URL, PREVIOUS_MANUAL_URL, manualPageUrl, printedPageUrl } from '../data/manual';
import { rulesetLinks } from '../data/rulePages';
import { ManualQuote, ManualUpdate, manualUpdates } from '../data/manualUpdates';
import RuleLinks from './RuleLinks';

const CONTACT_EMAIL = 'hello@jirehdigitalsolutions.com';

const Quote = ({ heading, quote, href }: { heading: string; quote: ManualQuote; href: string }) => (
  <div className="bg-gray-50 rounded-lg p-4 border border-gray-300">
    <div className="font-semibold text-gray-700 mb-2">{heading}</div>
    <blockquote className="text-gray-700">“{quote.quote}”</blockquote>
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-700 hover:text-blue-900 underline text-sm mt-2 inline-block"
    >
      {quote.section}, p. {quote.page}
    </a>
  </div>
);

const UpdateDetails = ({ update }: { update: ManualUpdate }) => (
  <div className="px-4 md:px-6 pb-6 space-y-5">
    <div className={`grid items-start gap-4 ${update.before ? 'md:grid-cols-2' : ''}`}>
      {update.before && (
        <Quote
          heading="June 2026 manual"
          quote={update.before}
          href={printedPageUrl(PREVIOUS_MANUAL_URL, update.before.page)}
        />
      )}
      <div className="space-y-4">
        {update.after.map((quote) => (
          <Quote
            key={quote.quote}
            heading={update.before ? 'October 2026 manual' : 'New in the October 2026 manual'}
            quote={quote}
            href={manualPageUrl(quote.page)}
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

/** The October 2026 changes to LARA's guidance, independent of the selected facility type. */
const ManualUpdates = ({ onOpen }: { onOpen?: () => void }) => {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      aria-labelledby="october-2026-heading"
      className="bg-white border-2 border-indigo-300 rounded-xl p-4 md:p-6 space-y-4"
    >
      <div className="space-y-2">
        <h2 id="october-2026-heading" className="text-2xl font-bold text-indigo-900 flex items-center gap-3">
          <BookOpen className="w-7 h-7 flex-shrink-0" />
          October 2026 Manual Updates
        </h2>
        <p className="text-gray-700">
          LARA revised its{' '}
          <a href={MANUAL_URL} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-900 underline">
            AFC Technical Assistance Manual
          </a>{' '}
          on {MANUAL_EDITION}. The rules themselves did not change. These are the {manualUpdates.length} places where the
          state's guidance about them did, compared with the June 2026 edition.
        </p>
      </div>

      <div className="space-y-3">
        {manualUpdates.map((update) => {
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
              <div id={`${update.id}-details`}>{isOpen && <UpdateDetails update={update} />}</div>
            </div>
          );
        })}
      </div>

      <div className="bg-indigo-50 rounded-lg p-4 flex items-start gap-3">
        <Mail className="w-5 h-5 text-indigo-700 flex-shrink-0 mt-1" />
        <p className="text-indigo-900">
          Which of these changes is hardest for your home? Tell us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline hover:text-indigo-700 break-words">
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
};

export default ManualUpdates;
