import { MANUAL_EDITION, MANUAL_URL, PREVIOUS_MANUAL_URL } from './manual';
import { ManualUpdate } from './manualUpdateTypes';
import { juneUpdates } from './manualUpdatesJune2026';
import { marchUpdates } from './manualUpdatesMarch2026';
import { octoberUpdates } from './manualUpdatesOctober2026';

export type EditionId = 'october-2026' | 'june-2026' | 'march-2026' | 'december-2025';

export interface ManualEdition {
  id: EditionId;
  /** Month and year, as shown on buttons and headings. */
  name: string;
  date: string;
  url: string;
  /** URL hash, so each edition can be bookmarked and shared. */
  hash: string;
  /** Changes from the edition before it. Empty for the first edition. */
  updates: ManualUpdate[];
  /** Anything else a reader should know about the edition. */
  note?: string;
}

/** Every edition LARA has issued for the November 2025 rules that we know of, newest first. */
export const manualEditions: ManualEdition[] = [
  {
    id: 'october-2026',
    name: 'October 2026',
    date: MANUAL_EDITION,
    url: MANUAL_URL,
    hash: '#october-2026-manual',
    updates: octoberUpdates,
  },
  {
    id: 'june-2026',
    name: 'June 2026',
    date: 'June 3, 2026',
    url: PREVIOUS_MANUAL_URL,
    hash: '#june-2026-manual',
    updates: juneUpdates,
    note: 'LARA also added a line to the introduction saying the manual "is not a new set of rules or regulations."',
  },
  {
    id: 'march-2026',
    name: 'March 2026',
    date: 'March 25, 2026',
    url: 'https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/afc/AFC-Technical-Assistance-Manual.pdf',
    hash: '#march-2026-manual',
    updates: marchUpdates,
    note: 'The cover of this edition still says December 19, 2025. The date at the bottom of each page is March 25, 2026.',
  },
  {
    id: 'december-2025',
    name: 'December 2025',
    date: 'December 19, 2025',
    url: 'https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/afc/AFC-Licensing-Technical-Assistance-Manual.pdf',
    hash: '#december-2025-manual',
    updates: [],
  },
];

export const CURRENT_EDITION = manualEditions[0];
export const FIRST_EDITION = manualEditions[manualEditions.length - 1];

export const totalUpdates = manualEditions.reduce((total, { updates }) => total + updates.length, 0);

/** The edition a given one was compared with, or undefined for the first. */
export const previousEdition = (id: EditionId): ManualEdition | undefined =>
  manualEditions[manualEditions.findIndex((edition) => edition.id === id) + 1];

/** Editions after December 2025 that changed the guidance on a rule such as "R 400.633", oldest first. */
export const editionsThatChanged = (rule: string): ManualEdition[] =>
  manualEditions
    .filter(({ updates }) => updates.some((update) => update.rule.split(', ').some((cited) => cited.split('(')[0] === rule)))
    .reverse();
