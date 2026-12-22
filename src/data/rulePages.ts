import { RULESET_URL } from './manual';

/**
 * PDF page on which each cited rule starts in the state's current ruleset file
 * (41 pages, "Courtesy of Michigan Administrative Rules" in the footer). The
 * 39-page edition filed on November 3, 2025 has the same text on different pages,
 * so recheck these numbers if LARA replaces the file.
 */
const RULESET_PAGES: Record<string, number> = {
  'R 400.613(3)': 5,
  'R 400.615': 5,
  'R 400.617(1)(i)': 6,
  'R 400.619': 6,
  'R 400.619(8)': 7,
  'R 400.623(1)': 8,
  'R 400.623(4)': 8,
  'R 400.623(7)': 8,
  'R 400.625': 9,
  'R 400.627(1)-(2)': 9,
  'R 400.629(1)': 9,
  'R 400.629(2)': 9,
  'R 400.629(5)-(7)': 10,
  'R 400.631(2)': 10,
  'R 400.631(3)': 10,
  'R 400.631(4)': 10,
  'R 400.631(5)': 10,
  'R 400.633(1)(a)': 11,
  'R 400.633(1)(b)': 11,
  'R 400.633(1)': 11,
  'R 400.635(1)': 11,
  'R 400.635(3)': 11,
  'R 400.637(3)': 12,
  'R 400.637(4)': 12,
  'R 400.637(4)(7)(8)': 12,
  'R 400.637(5)': 12,
  'R 400.637(7)': 12,
  'R 400.637(10)': 12,
  'R 400.637(18)': 13,
  'R 400.639(1)(i)': 13,
  'R 400.639(1)(e)': 13,
  'R 400.639(1)(g)': 13,
  'R 400.639(1)-(3)': 13,
  'R 400.647(12)': 17,
  'R 400.651(6)': 18,
  'R 400.657(8)': 19,
  'R 400.659(5)': 19,
  'R 400.661(3)': 20,
  'R 400.663': 20,
  'R 400.663(4)': 20,
  'R 400.663(4) & (7)': 20,
  'R 400.663(6)': 21,
  'R 400.665': 21,
  'R 400.675(1)': 23,
  'R 400.675(2)': 23,
  'R 400.675(4)(b)(iii)': 23,
  'R 400.675(4)(f)': 23,
  'R 400.675(5)': 24,
  'R 400.677(1)-(3)': 24,
  'R 400.677(2)(d)': 24,
  'R 400.681': 25,
  'R 400.681(3)(b)': 25,
  'R 400.685(8)': 27,
  'R 400.685(9)': 27,
  'R 400.687(1)': 28,
  'R 400.687(3)': 28,
  'R 400.687(4)-(7)': 28,
  'R 400.691(1)': 29,
  'R 400.693': 30,
  'R 400.693(3)': 31,
  'R 400.699': 32,
  'R 400.701(1), (3)': 32,
  'R 400.701(1)-(4)': 32,
  'R 400.715(1)': 35,
  'R 400.715(2)': 35,
  'R 400.715(3)-(4)': 35,
  'R 400.725(3)': 37,
  'R 400.725(5)': 37,
  'R 400.727(6)': 38,
  'R 400.727(6)-(7)': 38,
  'R 400.727(7)': 38,
  'R 400.729(4)': 38,
  'R 400.731(1)': 38,
  'R 400.731(2)': 39,
};

/** PDF pages in the previous rulesets hosted in public/. */
const PREVIOUS_RULE_PAGES: Record<string, number> = {
  // family_home_rules.pdf. R 400.1425 is left out: its page (16) is damaged in our copy and opens blank.
  'R 400.1404': 7,
  'R 400.1404(1)': 7,
  'R 400.1405(3)': 7,
  'R 400.1407': 8,
  'R 400.1409(1)(k)': 10,
  'R 400.1419': 13,
  'R 400.1419(2)': 13,
  'R 400.1420': 14,
  'R 400.1421': 14,
  'R 400.1433': 18,
  'R 400.1437': 19,
  'R 400.1438': 19,
  'R 400.1439': 20,
  // small_group_home_rules.pdf
  'R 400.14203': 11,
  'R 400.14204': 11,
  'R 400.14204(1)': 11,
  'R 400.14205(4)-(5)': 12,
  'R 400.14206': 12,
  'R 400.14207': 13,
  'R 400.14304(1)(k)': 18,
  'R 400.14313': 23,
  'R 400.14314': 23,
  'R 400.14315': 23,
  'R 400.14318': 26,
  'R 400.14402': 27,
  'R 400.14410': 31,
  'R 400.14505(6)': 33,
  // large_group_home_rules.pdf
  'R 400.15203': 8,
  'R 400.15204': 8,
  'R 400.15204(1)': 8,
  'R 400.15205(4)-(5)': 9,
  'R 400.15206': 10,
  'R 400.15304(1)(k)': 17,
  'R 400.15313': 21,
  'R 400.15314': 22,
  'R 400.15315': 22,
  'R 400.15318': 25,
  'R 400.15402': 27,
  'R 400.15410': 31,
  // congregate_rules.pdf
  'R 400.2402': 1,
  'R 400.2402(3)': 1,
  'R 400.2403': 2,
  'R 400.2404a': 3,
  'R 400.2406(2)': 4,
  'R 400.2407': 4,
  'R 400.2412': 6,
  'R 400.2413': 6,
  'R 400.2414': 6,
  'R 400.2418(5)': 8,
  'R 400.2421': 8,
  'R 400.2422': 9,
  'R 400.2433(13)': 11,
  'R 400.2457': 15,
  'R 400.2461': 15,
  'R 400.2471': 15,
  'R 400.2472': 15,
  'R 400.2473': 16,
  'R 400.2474': 16,
  'R 400.2475': 16,
};

export interface RuleLink {
  label: string;
  url: string;
}

const linksFor = (rule: string, pdfUrl: string, pages: Record<string, number>): RuleLink[] =>
  rule
    .replace(' (legacy)', '')
    .split(/, (?=R )/)
    .filter((citation) => citation in pages)
    .map((citation) => ({
      label: `${citation}, PDF page ${pages[citation]}`,
      url: `${pdfUrl}#page=${pages[citation]}`,
    }));

/** One link per rule cited, each opening the ruleset at the page where that rule starts. */
export const rulesetLinks = (rule: string): RuleLink[] => linksFor(rule, RULESET_URL, RULESET_PAGES);

/** As above for a previous ruleset. Falls back to the whole document when no single rule is cited. */
export const previousRuleLinks = (rule: string, pdfUrl: string): RuleLink[] => {
  const links = linksFor(rule, pdfUrl, PREVIOUS_RULE_PAGES);
  return links.length > 0 ? links : [{ label: 'Previous rules (whole PDF)', url: pdfUrl }];
};
