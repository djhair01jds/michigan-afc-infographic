/** The shape of one change between two editions of the AFC Technical Assistance Manual. */

export type GuidanceSection = 'Technical assistance' | 'Indicators' | 'Recommendations';

export interface ManualQuote {
  section: GuidanceSection;
  /** Printed page number in the edition quoted. */
  page: number;
  quote: string;
  /** For an earlier edition's wording that the current manual still carries: its printed page there. */
  currentPage?: number;
}

export interface KeyElement {
  label?: 'Must' | 'Must not' | 'May' | 'Should' | 'Recommended' | 'Assessed';
  text: string;
}

export interface ManualUpdate {
  id: string;
  title: string;
  rule: string;
  /** Short description of the direction of the change, shown as a badge. */
  change: string;
  appliesTo: string;
  summary: string;
  before: ManualQuote | null;
  after: ManualQuote[];
  keyElements: KeyElement[];
  /** Lists the manual gives as part of the change. */
  lists?: { heading: string; items: string[] }[];
  note?: string;
}

/** Who Part 7 of the ruleset applies to. */
export const PART_7_HOMES =
  'Family homes, and small group homes with 6 or fewer residents, licensed after March 27, 1980';

/** R 400.727(6) and (7) reach only these homes, not every Part 7 home. */
export const HARDWIRED_ALARM_HOMES =
  'Family homes, and small group homes with 6 or fewer residents, that are newly built, newly licensed or converted, or that change license type or licensee';
