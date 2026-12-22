/**
 * What LARA changed between the June 3 and October 7, 2026 editions of the
 * AFC Technical Assistance Manual. `quote` text is copied exactly from the manual.
 */

export type GuidanceSection = 'Technical assistance' | 'Indicators' | 'Recommendations';

export interface ManualQuote {
  section: GuidanceSection;
  /** Printed page number in the October edition, or in the June edition for `before`. */
  page: number;
  quote: string;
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

const PART_7_HOMES =
  'Family homes, and small group homes with 6 or fewer residents, licensed after March 27, 1980';

export const manualUpdates: ManualUpdate[] = [
  {
    id: 'update-applicant-paperwork',
    title: 'Application Paperwork Now Counts',
    rule: 'R 400.623(1)',
    change: 'Tighter for applicants',
    appliesTo: 'Applicants for an original license',
    summary:
      'How an applicant handles the application paperwork is now part of what LARA may weigh. This passage is not aimed at homes that are already licensed.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 21,
        quote:
          "During the licensing process, the Division may consider the applicant's ability to follow application instructions and submit complete, acceptable documentation within the timeframes provided. If a documented pattern of missing or noncompliant submissions demonstrates that the applicant lacks the required administrative capability, the Division may refuse to issue an original AFC license.",
      },
    ],
    keyElements: [
      { text: 'Applicants must demonstrate the administrative capability to operate a facility.' },
      { text: 'LARA may consider whether you follow the instructions and send complete, acceptable documents on time.' },
      { text: 'A documented pattern of missing or noncompliant submissions may lead to refusal of an original license.' },
    ],
  },
  {
    id: 'update-health-statement',
    title: 'Who May Sign a Health Statement',
    rule: 'R 400.631(2)',
    change: 'Clarified',
    appliesTo: 'All facility types',
    summary:
      "What matters is whether the physician authorized the person who signed. Being a nurse, or working at your facility, is not enough on its own.",
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 36,
        quote:
          "A physician's designee is someone authorized by the physician to complete and sign the statement on the physician's behalf, within that person's professional scope of practice. A nurse employed by the AFC facility does not qualify as a physician's designee solely because the nurse is licensed or works at the facility.",
      },
    ],
    keyElements: [
      { label: 'Must', text: "The statement is signed by a licensed physician or the physician's designee." },
      { text: 'A designee is authorized by the physician and acts within their own professional scope of practice.' },
      { text: 'A nurse you employ can still sign if the physician has authorized them and it is within their scope of practice.' },
    ],
  },
  {
    id: 'update-financial-requests',
    title: 'When LARA May Ask for Financial Records',
    rule: 'R 400.635(1)',
    change: 'Clarified',
    appliesTo: 'All facility types',
    summary:
      'LARA now explains what may prompt a request for records beyond your budget, and says requests should be limited to the concern.',
    before: {
      section: 'Indicators',
      page: 42,
      quote: 'Consultants may request (a) through (e) from an applicant/licensee at any time, when necessary.',
    },
    after: [
      {
        section: 'Indicators',
        page: 42,
        quote:
          "They may be requested when the budget raises questions, or when there are complaints or observations about a licensee's ability to provide required care and services. The documents requested should be relevant and limited to what is necessary to evaluate the specific concern.",
      },
    ],
    lists: [
      {
        heading: 'Examples of what may prompt a request (not a complete list)',
        items: [
          'Utility shutoff notices, unpaid bills or interrupted essential services',
          'Not enough food, household supplies, medications, personal care items or bedding',
          'Required repairs not done because funds are unavailable',
          'Late or missed paychecks, too few staff, or being unable to hire because of money',
          'Vendors reporting unpaid invoices that could affect resident services',
          'Concerns that resident funds were not used appropriately',
          'Significant changes such as bankruptcy or foreclosure',
        ],
      },
    ],
    keyElements: [
      { text: 'Invoices, purchase orders, receipts and similar records would not necessarily be requested in every case.' },
      { text: 'You can use the examples above as a self-check.' },
    ],
  },
  {
    id: 'update-capability',
    title: 'How LARA Judges Capability',
    rule: 'R 400.635(3)',
    change: 'Criteria published',
    appliesTo: 'All facility types',
    summary:
      'LARA has published twelve signs of financial and administrative capability. They describe how an existing duty is assessed and do not add a new one.',
    before: null,
    after: [
      {
        section: 'Indicators',
        page: 43,
        quote:
          "Determination is based on the totality of the available information, including application materials, interviews, inspections, financial documents, staffing records, compliance history, and the applicant's/licensee's response to identified concerns.",
      },
    ],
    lists: [
      {
        heading: 'Financial capability may be shown by',
        items: [
          'A realistic operational budget with expected income and expenses',
          'Enough funds for staffing, food, utilities, insurance, transportation, maintenance, supplies and the unexpected',
          'Paying employees, utilities and vendors on time',
          'Financial records showing that required care is being provided',
          'Maintaining the facility and promptly correcting deficiencies',
          'No recurring shutoff notices, unpaid bills, payroll problems or supply shortages',
        ],
      },
      {
        heading: 'Administrative capability may be shown by',
        items: [
          'Adequate staffing, scheduling, training and supervision systems',
          'Complete, accurate resident, employee, medication, incident and financial records',
          'Policies and procedures that meet licensing requirements',
          'Effective systems for assessment, care planning, medication, emergencies and complaints',
          'Identifying and correcting violations and staying in compliance',
          'Being able to complete the original licensing application process',
        ],
      },
    ],
    keyElements: [{ label: 'Assessed', text: 'LARA weighs all the available information together, not any single item.' }],
  },
  {
    id: 'update-naloxone',
    title: 'Naloxone Without an Individual Prescription',
    rule: 'R 400.675(1)',
    change: 'Obstacle removed',
    appliesTo: 'All facility types',
    summary:
      "LARA now explains that naloxone can be obtained for emergencies under the state's standing order. The manual does not require you to stock it.",
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 86,
        quote:
          'Although individual doctor prescriptions still work for this, as an alternative, family, friends, or others can now obtain naloxone to use in an emergency without an individual prescription.',
      },
    ],
    keyElements: [
      { label: 'May', text: 'A pharmacist may dispense naloxone without an individual prescription and without naming a patient.' },
      { text: 'Individual prescriptions still work.' },
    ],
  },
  {
    id: 'update-insulin-pens',
    title: 'Storing Insulin Pens Outside the Box',
    rule: 'R 400.675(2)',
    change: 'Relaxed, with conditions',
    appliesTo: 'Any facility that stores insulin pens',
    summary:
      'A pen may come out of its pharmacy-labeled box so it can be stored at the right temperature. You still have to keep the box.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 87,
        quote:
          'When a pharmacy dispenses insulin pens in a pharmacy-labeled box and does not label each pen individually, the individual pen may be removed from the box for storage at the manufacturer-required temperature. The in-use pen must be clearly identified for the specific resident, kept locked, and readily traceable to the original pharmacy-labeled box maintained at the facility.',
      },
    ],
    keyElements: [
      { label: 'May', text: 'Remove an unlabeled pen from its pharmacy-labeled box to store it at the required temperature.' },
      { label: 'Must', text: 'Clearly identify the in-use pen for the specific resident and keep it locked.' },
      { label: 'Must', text: 'Keep the original labeled box at the facility so the pen can be traced to it.' },
      { label: 'Should', text: 'Document the date the pen was opened and its discard date.' },
    ],
  },
  {
    id: 'update-dose-change',
    title: 'When a Dose Changes Before the Next Refill',
    rule: 'R 400.675(4)(b)(iii)',
    change: 'Clarified',
    appliesTo: 'All facility types',
    summary:
      'Follow the new written order and the updated medication record. The old pharmacy label stays as it is until the refill.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 89,
        quote:
          "The licensee must obtain a clear, written prescriber's order that includes the new instructions and authorizes continued use of the medication already dispensed. The medication administration record must be updated to reflect the new order.",
      },
      {
        section: 'Technical assistance',
        page: 90,
        quote: 'The pharmacy label must not be removed, altered, or replaced by the licensee or staff.',
      },
    ],
    keyElements: [
      { label: 'Must', text: 'Get a clear written order with the new instructions that authorizes using the medication already dispensed.' },
      { label: 'Must', text: 'Update the medication administration record, and have staff follow it and the current order.' },
      { label: 'Must not', text: 'Remove, alter or replace the pharmacy label.' },
      { label: 'May', text: 'Leave the original instructions on the label until the medication is refilled.' },
    ],
  },
  {
    id: 'update-temporary-absence',
    title: 'Medication for a Resident Who Is Away',
    rule: 'R 400.675(5)',
    change: 'Permitted, but discouraged',
    appliesTo: 'All facility types',
    summary:
      'You may now prepare doses in another container when a resident is temporarily away. LARA still prefers packaging that avoids moving medication, so read both parts.',
    before: {
      section: 'Technical assistance',
      page: 90,
      quote: 'Medications cannot be preset and must remain in their pharmacy labeled containers.',
    },
    after: [
      {
        section: 'Technical assistance',
        page: 93,
        quote:
          'While subrule (2) requires medications to remain in their pharmacy-labeled containers at the AFC home, subrule (5) does not prohibit the facility from preparing the needed doses in another suitable container when a resident will be temporarily away from the facility.',
      },
      {
        section: 'Recommendations',
        page: 93,
        quote:
          'Transferring medication from its original container for use outside the facility may increase the risk of medication errors, misidentification, contamination, loss, or incorrect administration.',
      },
    ],
    keyElements: [
      { label: 'Must', text: 'Give the resident, or whoever takes responsibility for them, the right medication and clear instructions.' },
      { label: 'May', text: 'Prepare the needed doses in another suitable container.' },
      { label: 'Should', text: 'Mark that container with the resident, medication, dose, route and administration time.' },
      { label: 'Recommended', text: 'Work with the pharmacy on packaging that avoids transferring medication.' },
      { label: 'Assessed', text: 'How medication and instructions are provided, documented and reconciled when the resident returns.' },
    ],
  },
  {
    id: 'update-heating-blankets',
    title: 'Heating Blankets and Heated Mattresses',
    rule: 'R 400.729(4)',
    change: 'Prohibition reversed',
    appliesTo: PART_7_HOMES,
    summary: "These went from prohibited to permitted, as long as you follow the manufacturer's instructions.",
    before: {
      section: 'Technical assistance',
      page: 127,
      quote: 'The use of heating blankets and heated mattresses is prohibited.',
    },
    after: [
      {
        section: 'Technical assistance',
        page: 130,
        quote: "The use of heating blankets and heated mattresses, in accordance with manufactures' instructions, is permitted.",
      },
    ],
    keyElements: [
      { label: 'May', text: "Use heating blankets and heated mattresses in line with the manufacturer's instructions." },
      { text: 'The rule on portable heating units still says to take the residents you serve and their safety into account.' },
    ],
    note: 'This guidance sits in Part 7 of the rules. If your home is outside that group, ask your licensing consultant before relying on it.',
  },
  {
    id: 'update-basement-fire-door',
    title: 'Fire Door Between Basement and First Floor',
    rule: 'R 400.731(1)',
    change: 'Equivalent accepted',
    appliesTo: `${PART_7_HOMES}, with a heating plant in the basement`,
    summary:
      'A 20-minute fire-rated door may now be accepted in place of a solid-core wood door. The wording about gaps around the door also changed.',
    before: {
      section: 'Technical assistance',
      page: 128,
      quote:
        'Gaps around the edges of a properly installed and maintained fire door should be small enough to prevent the passage of fire and smoke.',
    },
    after: [
      {
        section: 'Technical assistance',
        page: 130,
        quote:
          'The door and frame must be properly installed and maintained so that gaps do not compromise their fire and smoke protection.',
      },
      {
        section: 'Technical assistance',
        page: 130,
        quote:
          'A 20-minute fire-rated door may be accepted as equivalent to a solid-core wood door, provided the door is at least 1¾ inches thick and meets the requirements for the frame, self-closing device, and positive latching hardware.',
      },
    ],
    keyElements: [
      { label: 'May', text: 'Use a 20-minute fire-rated door at least 1¾ inches thick that meets the frame, self-closing and latching requirements.' },
      { label: 'Must', text: 'Install and maintain the door and frame so gaps do not weaken fire and smoke protection.' },
    ],
  },
  {
    id: 'update-heating-enclosure',
    title: 'Door on a Heating Plant Room',
    rule: 'R 400.731(2)',
    change: 'Equivalent accepted',
    appliesTo: `${PART_7_HOMES}, with a heating plant on the residents' level or in a basement regularly used for resident activities`,
    summary: 'A labeled 20-minute fire-rated door is now accepted on the heating plant room too.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 131,
        quote:
          '… national recognized fire-safety standards accept a labeled 20-minute fire-rated door as equivalent to a 1¾-inch solid-core wood door. Accordingly, the department will also accept this alternative.',
      },
    ],
    keyElements: [
      { label: 'May', text: 'Use a labeled 20-minute fire-rated door instead of a 1¾-inch solid-core wood door.' },
      { label: 'Must', text: 'Keep the room itself built of materials with a 1-hour fire-resistance rating.' },
    ],
    note: 'LARA also shortened its explanation for basements. The separate requirement for a door between the basement and first floor still applies.',
  },
];
