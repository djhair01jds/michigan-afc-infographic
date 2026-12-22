import { ManualUpdate, PART_7_HOMES } from './manualUpdateTypes';

/**
 * What LARA changed between the March 25 and June 3, 2026 editions of the
 * AFC Technical Assistance Manual. `quote` text is copied exactly from the manual.
 */
export const juneUpdates: ManualUpdate[] = [
  {
    id: 'june-continuously-licensed',
    title: 'What "Continuously Licensed" Means',
    rule: 'R 400.623(4), R 400.647(12), R 400.651(6)',
    change: 'Defined',
    appliesTo: 'Older homes that rely on an exception for continuous licensing',
    summary:
      'A new license after a change of owner or location does not break continuous licensing, as long as there was no gap between licenses.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 26,
        currentPage: 26,
        quote:
          'This includes situations in which a new license was required due to a change in ownership, licensee, location, or licensure status, provided there was no interruption in licensure between the previous and subsequent license.',
      },
    ],
    keyElements: [
      { text: 'Any lapse, closure, revocation or period of operating unlicensed breaks it.' },
      { text: 'The definition is given for exceptions to the education requirement for licensees and administrators, stairway design, and housing residents above the second floor.' },
    ],
    note: 'Each exception has its own cutoff date and facility types, so read the rule before relying on it.',
  },
  {
    id: 'june-designated-person',
    title: 'Who Can Stand In for the Licensee',
    rule: 'R 400.623(7)',
    change: 'Tighter',
    appliesTo: 'All facility types',
    summary:
      "The person you name to cover a temporary absence must meet the licensee or administrator's training and health screening requirements. Before, LARA only recommended that they meet the licensee's qualifications.",
    before: {
      section: 'Recommendations',
      page: 26,
      quote:
        'It is strongly recommended that the designated individual meet all of the licensee qualifications as outlined in R 400.623.',
    },
    after: [
      {
        section: 'Technical assistance',
        page: 26,
        currentPage: 27,
        quote:
          'The individual designated to act in this capacity must be qualified to perform the duties of the licensee or administrator and must meet all applicable licensee/administrator training and health screening requirements.',
      },
      {
        section: 'Recommendations',
        page: 27,
        currentPage: 27,
        quote:
          'It is recommended that licensees designate more than one individual to act in this capacity to ensure coverage across all shifts, weekends, and unexpected absences and to reduce the risk of noncompliance if the primary individual is unavailable.',
      },
    ],
    keyElements: [
      { label: 'Must', text: 'The person meets all training and health screening requirements that apply to a licensee or administrator.' },
      { label: 'Must', text: 'The person passes the same background check as direct care staff, including fingerprinting.' },
      { label: 'Recommended', text: 'Write a chain of command with names, order and contact details, and post it where staff can see it.' },
      { label: 'Assessed', text: 'Consultants may review the written designation, check the background check status, and ask staff who is in charge.' },
    ],
  },
  {
    id: 'june-minor-pay',
    title: 'Paying 16- and 17-Year-Old Staff',
    rule: 'R 400.629(2)',
    change: 'Recommendation added',
    appliesTo: 'All facility types that employ minors as direct care staff',
    summary: 'The rules allow it under conditions, but your funding source may not. LARA suggests checking first.',
    before: null,
    after: [
      {
        section: 'Recommendations',
        page: 29,
        currentPage: 29,
        quote:
          'It is recommended that licensees verify with the applicable pay source whether compensation is permitted for 16- and 17-year-old employees.',
      },
    ],
    keyElements: [{ label: 'Recommended', text: 'Ask the pay source before counting on it to cover the wages of a 16- or 17-year-old.' }],
  },
  {
    id: 'june-baseline-screening',
    title: 'When a Health Screening Needs a Referral',
    rule: 'R 400.631(5)',
    change: 'Clarified',
    appliesTo: 'All facility types that run their own baseline screenings',
    summary: 'Your screener looks for warning signs and refers when needed. They are not expected to diagnose.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 38,
        currentPage: 38,
        quote:
          'The purpose of the screening is not to diagnose medical conditions, but rather to identify potential signs, symptoms, or risk factors that could indicate a communicable disease or other health concern that may affect the safety of residents or staff.',
      },
    ],
    keyElements: [
      { label: 'Should', text: 'Use reasonable judgment about whether someone needs a licensed health care provider to assess them.' },
      { text: 'A referral may fit when someone may be ill, contagious, or not medically able to do the job safely.' },
    ],
  },
  {
    id: 'june-floating-staff',
    title: 'Staff Shared Between Two Homes',
    rule: 'R 400.633(1)',
    change: 'Limit spelled out',
    appliesTo: 'Licensees with more than one facility',
    summary: 'A floating staff member can help out, but cannot count toward the minimum staffing of two facilities at once.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 39,
        currentPage: 40,
        quote:
          'However, they cannot be counted as the required minimum staff for multiple facilities simultaneously.',
      },
    ],
    keyElements: [
      { label: 'May', text: 'Use floating or roaming staff for extra support or temporary help between two facilities.' },
      { label: 'Must not', text: 'Count one person toward the required minimum at more than one facility at the same time.' },
    ],
  },
  {
    id: 'june-debit-cards',
    title: "Holding a Resident's Debit Card",
    rule: 'R 400.637(7)',
    change: 'Clarified',
    appliesTo: 'All facility types',
    summary:
      'Keeping a card only for safekeeping does not count as holding funds. Using it for the resident does, and the $400 limit then applies.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 44,
        currentPage: 46,
        quote:
          "A licensee is considered in compliance with this rule when holding a resident's debit card solely for safekeeping purposes, such as preventing loss or theft",
      },
      {
        section: 'Technical assistance',
        page: 44,
        currentPage: 46,
        quote:
          'The licensee must ensure that no more than $400.00 per resident is accessible or managed at any given time after payment of charges owed',
      },
    ],
    keyElements: [
      { text: "Safekeeping means you do not manage the funds, cannot get into the account, and do not know the PIN." },
      { label: 'Must', text: 'Keep what you can access or manage to $400 per resident, after charges owed are paid, if you use the card for the resident.' },
      { label: 'Recommended', text: 'Document which arrangement applies, with written acknowledgment from the resident or their designated representative.' },
      { label: 'Recommended', text: 'Set up internal procedures that prevent unauthorized access to PINs and accounts.' },
    ],
  },
  {
    id: 'june-account-signer',
    title: "Signing on a Resident's Bank Account",
    rule: 'R 400.637(5), R 400.637(10)',
    change: 'Permitted, with conditions',
    appliesTo: 'All facility types',
    summary:
      'You may be a signer on a resident\'s account if the care agreement authorizes it. The money stays the resident\'s, and you may not own any part of it.',
    before: {
      section: 'Indicators',
      page: 44,
      quote:
        'If the licensee\'s or their designee\'s name appears on the account, the consultant may assure that the licensee is holding the account "in trust for" the resident.',
    },
    after: [
      {
        section: 'Technical assistance',
        page: 45,
        currentPage: 45,
        quote:
          "If authorized in the Resident Care Agreement, a licensee may serve as an Authorized Signer, Convenience Signer, or Agent Signer on a resident's account(s).",
      },
      {
        section: 'Technical assistance',
        page: 46,
        currentPage: 47,
        quote:
          "However, the funds within the account remain the sole property of the resident, and the licensee may not claim legal ownership interest of the resident's funds.",
      },
    ],
    keyElements: [
      { label: 'May', text: 'Write checks, make deposits, withdraw funds and manage bill payments for the resident.' },
      { label: 'Must not', text: "Claim ownership of the resident's funds." },
      { label: 'Assessed', text: 'Consultants may review the care agreement, signature cards, transaction records and receipts, and interview the resident.' },
    ],
  },
  {
    id: 'june-four-beds',
    title: 'Older Family Homes With 3 or 4 Beds in a Room',
    rule: 'R 400.659(5)',
    change: 'Variance route explained',
    appliesTo: 'Family homes licensed on or before May 24, 1994, with a license in continuous effect through November 3, 2025',
    summary: 'These homes may apply for a variance to the limit on beds in one bedroom. Follow the current rule until it is approved.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 69,
        currentPage: 71,
        quote:
          'AFC Family Homes that were licensed on or before May 24, 1994, and whose license has remained in continuous effect through November 3, 2025, may apply for a variance to R 400.659(5).',
      },
    ],
    keyElements: [
      { label: 'May', text: 'Apply for a variance if the home meets both conditions.' },
      { label: 'Should', text: 'Keep following the current rule until the department formally approves the variance.' },
    ],
  },
  {
    id: 'june-medication-errors',
    title: 'How Soon to Call About a Medication Error',
    rule: 'R 400.675(4)(f)',
    change: 'Time frame explained',
    appliesTo: 'All facility types',
    summary:
      'There is no fixed deadline. For critical medication, contact the health care professional immediately or as soon as possible. For other medication, the same day or next business day is often reasonable if the resident is not at risk.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 90,
        currentPage: 92,
        quote:
          'If the medication is critical (e.g., insulin, seizure medication, cardiac medication, antibiotics for active infection, etc.), contact should occur immediately or as soon as possible due to potential health and safety risks.',
      },
      {
        section: 'Technical assistance',
        page: 90,
        currentPage: 92,
        quote:
          'If the medication is non-critical (e.g., vitamin supplement, non-urgent routine medication), contact may occur within a reasonable timeframe, which in many situations could be the same day or the next business day, provided the resident is not placed at risk.',
      },
    ],
    keyElements: [
      { text: 'A missed dose counts as a medication error.' },
      { label: 'Recommended', text: "Write down the instructions you were given, what you did, and any follow-up on the resident's condition." },
    ],
  },
  {
    id: 'june-delayed-egress-rights',
    title: 'Delayed Exit Doors and Resident Rights',
    rule: 'R 400.681(3)(b)',
    change: 'Caution added',
    appliesTo: 'All facility types considering delayed egress systems',
    summary:
      'LARA allows doors that open after a delay if they are tied into the fire alarm. Other agencies may still limit or prohibit them.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 95,
        currentPage: 98,
        quote:
          'may consider delayed egresses to be restrictive interventions, which could limit or prohibit their use in AFC facilities depending on resident rights and service requirements.',
      },
    ],
    keyElements: [
      { label: 'May', text: 'Install a delayed egress system that is properly integrated with the fire alarm system.' },
      { text: 'The Michigan Department of Health and Human Services, local community mental health authorities and the Office of Recipient Rights may see it differently.' },
      { label: 'Recommended', text: "Talk to your licensing consultant and every resident's responsible agency first." },
    ],
  },
  {
    id: 'june-exit-doors',
    title: 'Delayed and Locked Doors on Exit Routes',
    rule: 'R 400.725(3)',
    change: 'Clarified',
    appliesTo: PART_7_HOMES,
    summary:
      'Delayed egress doors can meet this rule, but putting them on every exit may violate residents\' right to come and go. Staff-only doors may be locked if they are not a required exit.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 119,
        currentPage: 122,
        quote:
          "Subsequently, installing such systems to all exit doors may unduly restrict residents' ability to leave the facility. This could be considered a violation of the resident's right to freedom of movement under this rule.",
      },
      {
        section: 'Technical assistance',
        page: 120,
        currentPage: 122,
        quote:
          'Doors designated exclusively for employee use or service access (e.g., supply, maintenance, or utility areas) may be kept locked, provided they are not part of a required means of egress.',
      },
    ],
    keyElements: [
      { label: 'Must', text: 'Keep every required exit route accessible, unobstructed and up to life safety requirements at all times.' },
      { label: 'Must not', text: "Let a locked staff or service door get in the way of a resident's exit in an emergency." },
      { label: 'Recommended', text: "Talk to your licensing consultant and every resident's responsible agency before installing a delayed egress system." },
    ],
  },
  {
    id: 'june-care-agreement-signatures',
    title: 'If the Responsible Agency Will Not Sign',
    rule: 'R 400.685(8), R 400.685(9)',
    change: 'Clarified',
    appliesTo: 'All facility types',
    summary:
      "LARA explains why all parties sign the care agreement, and what to do when a resident's responsible agency refuses.",
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 100,
        currentPage: 103,
        quote:
          "If the responsible agency refuses to sign a resident's care agreement, this should be noted in the agreement.",
      },
    ],
    keyElements: [
      { label: 'Should', text: 'Note the refusal in the agreement. The same applies when an updated agreement is not signed.' },
      { text: 'Signatures help show that you made reasonable efforts to involve everyone.' },
    ],
  },
  {
    id: 'june-templates',
    title: 'State Templates You Can Use',
    rule: 'R 400.615, R 400.637(3), R 400.637(4), R 400.663(6), R 400.691(1), R 400.693(3)',
    change: 'Templates pointed out',
    appliesTo: 'All facility types',
    summary: 'The manual now points to more division templates. Using them is optional.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 108,
        currentPage: 110,
        quote:
          "Licensee may choose to use their own form for recording resident incidents and accident. The licensee's form must contain the same information as the department-approved form.",
      },
    ],
    lists: [
      {
        heading: 'Templates mentioned',
        items: [
          'Resident Register (BCHS-535)',
          'Resident Record of Valuables',
          'Resident Funds and Transactions',
          'Weekly Menu',
          'Resident Information and Identification Record',
          'Resident Weight Record',
          'Incident/Accident Report',
        ],
      },
    ],
    keyElements: [
      { label: 'May', text: 'Use the state template or create your own.' },
      { label: 'Must', text: 'Your own incident form includes everything on the department-approved form.' },
    ],
  },
];
