import { HARDWIRED_ALARM_HOMES, ManualUpdate } from './manualUpdateTypes';

/**
 * What LARA changed between the December 19, 2025 and March 25, 2026 editions of the
 * AFC Technical Assistance Manual. `quote` text is copied exactly from the manual.
 */
export const marchUpdates: ManualUpdate[] = [
  {
    id: 'march-overnight-visitors',
    title: 'Nurses, Clergy and Family Who Stay Overnight',
    rule: 'R 400.613(3)',
    change: 'Clarified',
    appliesTo: 'All facility types',
    summary:
      'Visiting professionals, and family of a hospice resident at the end of life, may stay overnight to support that resident. They do not count as occupants or affect your licensed capacity.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 14,
        currentPage: 14,
        quote:
          'Individuals providing these services are present in the home solely to deliver care or support to a specific resident and are not considered occupants of the facility.',
      },
      {
        section: 'Technical assistance',
        page: 14,
        currentPage: 14,
        quote:
          'When a resident is receiving hospice services and it has been determined that the resident is at the end-of-life stage, family members or relatives may remain in the home to provide comfort and support to the resident, including staying overnight if necessary.',
      },
    ],
    keyElements: [
      { text: 'This covers professionals you do not employ or control, such as visiting nurses, hospice staff and pastoral care providers.' },
      { text: 'It also covers family staying with a resident who is on hospice and at the end of life.' },
    ],
  },
  {
    id: 'march-fire-drills',
    title: 'Hospice Residents and Fire Drills',
    rule: 'R 400.619(8)',
    change: 'Expectation spelled out',
    appliesTo: 'All facility types',
    summary:
      'Every resident takes part in fire drills, including residents on hospice. Talk to your licensing consultant before leaving anyone out for a medical reason.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 17,
        currentPage: 18,
        quote:
          "Subsequently, all residents, including those receiving hospice services, are required to participate in fire drills conducted under the facility's emergency preparedness plan.",
      },
      {
        section: 'Technical assistance',
        page: 18,
        currentPage: 18,
        quote:
          'In these situations, licensees should not independently exclude residents from fire drills without consultation and proper documentation. Any accommodation must allow staff to demonstrate the ability to protect the resident during a fire emergency.',
      },
    ],
    lists: [
      {
        heading: 'Accommodations a consultant may share when a documented medical condition affects evacuation',
        items: [
          'Evacuation devices such as chairs, transfer sheets or sleds, or a wheelchair kept ready',
          'Moving the resident to a bedroom closer to an exit',
          "Staff simulating the resident's evacuation without moving the resident",
          'A partial drill, such as moving to a designated safe area instead of leaving the home',
        ],
      },
    ],
    keyElements: [
      { label: 'Must', text: "Contact your licensing consultant if a health care professional has documented in writing that evacuating may harm a resident's health." },
      { label: 'Must', text: "Record medical restrictions and approved accommodations in the resident's assessment plan." },
      { label: 'Must', text: 'Practice setting off the alarm, helping residents evacuate, and moving to a safe place outside.' },
      { label: 'Must', text: 'Practice staff duties such as checking bedrooms and bathrooms, accounting for every resident, and calling emergency services if needed.' },
      { label: 'Assessed', text: 'Consultants may compare drill records with your resident roster and look for residents who are routinely left out without documentation.' },
    ],
  },
  {
    id: 'march-emergency-practice',
    title: 'What to Practice and What to Write Down',
    rule: 'R 400.619(8)',
    change: 'Examples and record details added',
    appliesTo: 'All facility types',
    summary:
      'LARA added example scenarios for each type of emergency and a list of what your practice records should include.',
    before: {
      section: 'Technical assistance',
      page: 17,
      quote: 'Licensees must document each practice and maintain practice records for 2 years.',
    },
    after: [
      {
        section: 'Technical assistance',
        page: 19,
        currentPage: 19,
        quote:
          'Practices for each type of emergency may be conducted separately or combined into the same practice session. Licensees are required to document each practice and maintain these records for at least 2 years.',
      },
    ],
    lists: [
      {
        heading: 'Your records should include',
        items: [
          'Date and time of the practice',
          'Shift during which it took place',
          'Type of emergency practiced',
          'Staff who took part',
          'Whether residents took part, if applicable',
          'Any issues found or corrections made',
        ],
      },
      {
        heading: 'Examples of what to practice (not a complete list)',
        items: [
          'Medical: choking, a seizure or loss of consciousness, calling 911, and who does what',
          'Severe weather: moving residents to a basement or interior room, and watching weather alerts',
          'Extended utility outage: flashlights, backup lighting, indoor temperature, and when to relocate',
          'Other: a missing resident, a gas leak, a carbon monoxide alarm or an environmental hazard',
        ],
      },
    ],
    keyElements: [
      { text: 'Residents do not have to take part in practices other than fire. They may join if you decide it is safe and helpful for them.' },
      { label: 'Assessed', text: 'Consultants may look for missing shifts or quarters, review evacuation times, and interview staff on different shifts.' },
    ],
  },
  {
    id: 'march-background-checks',
    title: 'Background Checks for Agency Staff and Volunteers',
    rule: 'R 400.629(1)',
    change: 'Expanded to volunteers',
    appliesTo: 'All facility types that use agency staff or volunteers',
    summary:
      'Volunteers who do direct care work, or who are alone with residents, need a Workforce Background Check. For agency staff you may rely on verification from the agency.',
    before: {
      section: 'Technical assistance',
      page: 25,
      quote:
        'The licensee must either be able to obtain a background check from the temporary agency or must conduct a background check on temporary staff.',
    },
    after: [
      {
        section: 'Technical assistance',
        page: 28,
        currentPage: 29,
        quote:
          'If a volunteer is not acting as direct care staff but will have unsupervised access to residents, a Workforce Background Check is still required.',
      },
      {
        section: 'Technical assistance',
        page: 28,
        currentPage: 28,
        quote:
          'Obtain verification from the employment agency that a background check has been completed through the Workforce Background Check System',
      },
    ],
    keyElements: [
      { label: 'Must', text: 'Get verification of the check from the employment agency, or run the check yourself.' },
      { label: 'Must', text: 'Run a check on any volunteer who does direct care work or has unsupervised access to residents.' },
      { label: 'Must', text: 'Make sure agency staff and volunteers used for direct care also meet the training and competency requirements.' },
    ],
    note: 'This guidance is printed at the start of R 400.629, before subrule (1).',
  },
  {
    id: 'march-volunteer-health',
    title: 'Health Screening for Volunteers',
    rule: 'R 400.631(2), R 400.631(3), R 400.631(4), R 400.631(5)',
    change: 'Expanded to volunteers',
    appliesTo: 'All facility types that use volunteers',
    summary:
      'A volunteer who does the work of direct care staff must meet the same health requirements. LARA looks at the work, not the title.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 36,
        currentPage: 37,
        quote: 'The department considers the function being performed, not simply the title of the individual.',
      },
      {
        section: 'Technical assistance',
        page: 36,
        currentPage: 37,
        quote:
          'Licensees should implement reasonable screening practices, observe volunteer interactions with residents, assign appropriate duties, and address health or behavioral concerns that could negatively affect resident care.',
      },
    ],
    keyElements: [
      { label: 'Must', text: 'Volunteers doing direct care work meet the health statement, annual health review and baseline screening requirements.' },
      { label: 'Must', text: 'Take reasonable steps to assess and monitor whether every volunteer can safely interact with residents.' },
      { label: 'Recommended', text: 'Use a health screening or self-disclosure form, and ask volunteers to stay away when they are ill.' },
    ],
  },
  {
    id: 'march-sleeping-staff',
    title: 'When Sleeping Staff Are Enough',
    rule: 'R 400.633(1)',
    change: 'Clarified',
    appliesTo: 'All facility types where staff sleep overnight',
    summary:
      'Staff may sleep overnight if they can wake and respond. If residents need frequent or continuous care at night, you may also need awake staff.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 38,
        currentPage: 40,
        quote:
          'If residents require frequent assistance during the night, have significant medical or behavioral needs, or require continuous supervision, additional awake staff may be necessary to ensure that resident needs can be met in a timely manner.',
      },
    ],
    keyElements: [
      { label: 'Must', text: 'Staff can wake and help during the night, including in an emergency.' },
      { label: 'Must', text: 'Weigh the number of residents, their care needs, mobility, behavioral needs and any nighttime services.' },
    ],
  },
  {
    id: 'march-unclaimed-property',
    title: 'Notice About Belongings Left Behind',
    rule: 'R 400.637(18)',
    change: 'Email and text accepted',
    appliesTo: 'All facility types',
    summary: 'The written notice about property left after a discharge or death may be an email or a text message.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 46,
        currentPage: 50,
        quote:
          'Written notification may include email or text message correspondence, provided the licensee is able to produce verifiable documentation upon request.',
      },
    ],
    keyElements: [
      { label: 'May', text: "Notify the resident's designated representative by email or text message." },
      { label: 'Must', text: 'Be able to produce proof of the message if asked.' },
    ],
  },
  {
    id: 'march-education-records',
    title: 'Verifying Staff Education',
    rule: 'R 400.639(1)(e)',
    change: 'Eased for direct care staff',
    appliesTo: 'All facility types',
    summary:
      'There is no minimum education requirement for direct care staff. You still record what they report and make a reasonable effort to verify it.',
    before: {
      section: 'Technical assistance',
      page: 42,
      quote:
        'The licensee must have a process to verify that each employee meets the minimum experience, education, and training requirements of hiring.',
    },
    after: [
      {
        section: 'Technical assistance',
        page: 46,
        currentPage: 51,
        quote: 'Administrative licensing rules do not establish a minimum education requirement for direct care staff.',
      },
      {
        section: 'Technical assistance',
        page: 47,
        currentPage: 51,
        quote:
          "Maintaining documentation of the employee's reported education level, along with evidence of reasonable efforts to verify it when possible, would generally be considered sufficient to demonstrate compliance with the intent of the rule.",
      },
    ],
    lists: [
      {
        heading: 'Examples of acceptable documents',
        items: [
          'A high school diploma or GED',
          'A college diploma, transcript or certification',
          'Proof of completing a training or educational program',
          'A signed statement from the employee, if a third party cannot reasonably verify it',
        ],
      },
    ],
    keyElements: [
      { label: 'Must', text: "Keep a record of the employee's reported education and any efforts to verify it." },
      { label: 'Should', text: 'Document your attempts if a school is closed or records are unavailable.' },
    ],
  },
  {
    id: 'march-separation',
    title: 'What "Separation" Means',
    rule: 'R 400.639(1)(g)',
    change: 'Defined',
    appliesTo: 'All facility types',
    summary: 'Staff records need the dates employment began and ended, whatever the reason it ended.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 47,
        currentPage: 52,
        quote:
          "For purposes of this rule, \"separation\" refers to the point at which an employee's working relationship with the licensee ends.",
      },
    ],
    keyElements: [{ text: 'Resignation, termination, retirement and any other reason all count.' }],
  },
  {
    id: 'march-roommates',
    title: 'Roommates and Gender Identity',
    rule: 'R 400.657(8)',
    change: 'Guidance added',
    appliesTo: 'All facility types with shared bedrooms',
    summary:
      "Check roommate compatibility by asking every resident the same general questions, and protect each resident's privacy.",
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 65,
        currentPage: 70,
        quote:
          "Licensees are not required to disclose a resident's personal gender history; however, they should ensure that roommate placements are mutually agreeable and do not create situations where residents feel misled, unsafe, or uncomfortable.",
      },
      {
        section: 'Recommendations',
        page: 65,
        currentPage: 70,
        quote:
          'However, in care settings like AFC homes it is recommended that gender identity be treated as sensitive personal information and handled confidentially.',
      },
    ],
    keyElements: [
      { label: 'Must', text: 'Make sure no harassment or discrimination occurs.' },
      { label: 'Must', text: "Document any changes in the residents' assessment plans." },
      { label: 'Should', text: 'Consider other room arrangements if roommates are no longer compatible.' },
      { label: 'Recommended', text: 'Share information about a resident being transgender only if the resident volunteers it or gives clear consent.' },
      { label: 'Recommended', text: 'Keep clear anti-harassment procedures, and train staff on confidentiality and respectful communication.' },
    ],
  },
  {
    id: 'march-dietary-guidelines',
    title: 'Which Dietary Guidelines Apply',
    rule: 'R 400.663(4)',
    change: 'Clarified',
    appliesTo: 'All facility types',
    summary: 'Compliance is judged on the 2020–2025 Dietary Guidelines, even though newer editions may be available.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 69,
        currentPage: 74,
        quote:
          'Licensees may choose to consult newer editions for general nutritional guidance, but compliance determinations will be based on the 2020–2025 guidelines referenced in the rule.',
      },
    ],
    keyElements: [
      { label: 'Must', text: 'Follow the 2020–2025 edition, because the rule adopts it by name.' },
      { label: 'May', text: 'Use newer editions for general nutrition advice.' },
    ],
  },
  {
    id: 'march-hygiene-supplies',
    title: 'Helping Residents Get Hygiene Supplies',
    rule: 'R 400.677(2)(d)',
    change: 'Examples added',
    appliesTo: 'All facility types',
    summary: 'LARA lists ways to help residents who cannot get supplies such as soap and toothpaste on their own.',
    before: null,
    after: [
      {
        section: 'Technical assistance',
        page: 89,
        currentPage: 96,
        quote:
          'Maintaining commonly used hygiene supplies in the home that residents may access when needed, particularly for residents who do not independently manage personal purchases.',
      },
    ],
    keyElements: [
      { label: 'May', text: "Buy items with the resident's personal funds, with documentation when required." },
      { label: 'May', text: 'Help the resident shop, order online, or arrange supplies through family or a guardian.' },
      { label: 'May', text: 'Remind residents when supplies are running low.' },
    ],
  },
  {
    id: 'march-wireless-alarms',
    title: 'Wireless Smoke Alarms',
    rule: 'R 400.715(2), R 400.727(7)',
    change: 'Conditions explained',
    appliesTo: `Homes with special certification for 4 to 6 residents. Also: ${HARDWIRED_ALARM_HOMES}`,
    summary: 'Wireless alarms are acceptable if they are listed as one interconnected system and set each other off.',
    before: null,
    after: [
      {
        section: 'Indicators',
        page: 108,
        currentPage: 116,
        quote:
          'A consultant may verify that a wireless smoke detection system is not a random collection of wireless alarms, and is a listed household fire warning system designed to work together',
      },
    ],
    keyElements: [
      { label: 'Must', text: 'All alarms are listed and compatible as one wireless system, and any alarm triggers every alarm in the home.' },
      { label: 'Must', text: 'Alarms go in the same places a hardwired system would need them.' },
      { label: 'Assessed', text: 'Consultants may look for a UL or ETL mark, review documents showing the devices work together, and set off one alarm to test the rest.' },
    ],
    note: 'The same guidance appears twice in the manual, once for each rule. An addition to a home that is already licensed needs to meet R 400.727(6) only in the added part.',
  },
  {
    id: 'march-alarm-checks',
    title: 'How Consultants Check Smoke Alarms',
    rule: 'R 400.715(1), R 400.727(6)',
    change: 'Inspection steps published',
    appliesTo: `Homes with special certification for 4 to 6 residents. Also: ${HARDWIRED_ALARM_HOMES}`,
    summary: 'LARA now describes what a consultant may look at on your smoke alarms, which you can use as a self-check.',
    before: null,
    after: [
      {
        section: 'Indicators',
        page: 107,
        currentPage: 115,
        quote:
          'Consultants may test the system to confirm interconnected alarms activate simultaneously and that there are no alarms disabled or removed.',
      },
    ],
    lists: [
      {
        heading: 'Possible signs of a problem, listed under R 400.727(6)',
        items: [
          'No listing mark is visible',
          'The alarm looks like a novelty or decorative device',
          'No manufacturer is identified',
          'The alarm looks altered or damaged',
        ],
      },
    ],
    keyElements: [
      { label: 'Assessed', text: 'Alarms are securely mounted, undamaged and working, with batteries where required.' },
      { label: 'Assessed', text: 'Under R 400.727(6), a consultant may take an alarm off its bracket to find the UL or ETL mark, or check the manual or packaging.' },
    ],
  },
];
