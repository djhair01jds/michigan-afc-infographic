import React from 'react';
import { ArrowRight } from 'lucide-react';
import { RuleLink } from '../data/rulePages';

const RuleLinks = ({ links }: { links: RuleLink[] }) => (
  <div className="mt-2 flex flex-col items-start gap-1">
    {links.map(({ label, url }) => (
      <a
        key={label}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 text-sm inline-flex items-center gap-1"
      >
        {label} <ArrowRight className="w-3 h-3 flex-shrink-0" />
      </a>
    ))}
  </div>
);

export default RuleLinks;
