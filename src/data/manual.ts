/** Links and the guidance shown on each rule card, from LARA's AFC Technical Assistance Manual. */

export const MANUAL_EDITION = 'October 7, 2026';

/** When the site's content was last compared with LARA's ruleset and manual. Change it only after a full check. */
export const LAST_CHECKED = 'December 22, 2026';

export const MANUAL_URL =
  'https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/afc/AFC-TA-Manual-10-2026.pdf';

export const PREVIOUS_MANUAL_URL =
  'https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/afc/AFC-TA-Manual-rev-632026.pdf';

export const RULESET_URL =
  'https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf';

export const KEY_HIGHLIGHTS_URL =
  'https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/afc/Key-Highlights-of-New-Ruleset.pdf';

/** The manual's cover is unnumbered in both editions, so printed page N is page N + 1 of the PDF. */
export const printedPageUrl = (manualUrl: string, page: number): string => `${manualUrl}#page=${page + 1}`;

export const manualPageUrl = (page: number): string => printedPageUrl(MANUAL_URL, page);

export type GuidanceKind = 'Technical assistance' | 'Indicator' | 'Recommendation';

export interface GuidancePoint {
  kind: GuidanceKind;
  page: number;
  text: string;
}

export type GuidanceTopic =
  | 'newProviderTraining'
  | 'emergencyPreparedness'
  | 'personnelPolicies'
  | 'familyPersonnelPolicies'
  | 'wirelessSmokeAlarms'
  | 'staffRecords'
  | 'admissionPolicy'
  | 'visitation'
  | 'hygiene'
  | 'nutrition'
  | 'foodService'
  | 'staffTraining'
  | 'healthScreening'
  | 'minorStaff'
  | 'furnishings'
  | 'residentFunds'
  | 'staffing'
  | 'evacuationAssessment'
  | 'discharge'
  | 'incidents'
  | 'residentRights';

/** Keyed by topic, because one rule usually applies to several facility types. */
export const manualGuidance: Record<GuidanceTopic, GuidancePoint[]> = {
  newProviderTraining: [
    { kind: 'Technical assistance', page: 28, text: 'The training is virtual, free and offered on an ongoing basis. Sessions are announced through GovDelivery, so sign up for BCHS alerts.' },
  ],
  emergencyPreparedness: [
    { kind: 'Technical assistance', page: 17, text: 'Practice every type of emergency plan each quarter on each shift: fire, medical, weather, extended utility outage and other emergencies.' },
    { kind: 'Technical assistance', page: 18, text: 'All residents, including those on hospice, take part in fire drills. Contact your licensing consultant before excluding anyone for a medical reason. Residents do not have to join the other practices.' },
    { kind: 'Technical assistance', page: 19, text: 'Different types can be practiced in one session. Record the date, time, shift, scenario, staff who took part, whether residents took part, and any issues or corrections.' },
    { kind: 'Indicator', page: 19, text: 'Consultants may look for missing shifts or quarters, check evacuation times, and compare drill records with the resident roster.' },
  ],
  personnelPolicies: [
    { kind: 'Indicator', page: 113, text: 'Consultants may review job descriptions and proof that staff received them, and ask staff to explain their responsibilities.' },
  ],
  familyPersonnelPolicies: [
    { kind: 'Technical assistance', page: 15, text: "You may use the division's example policies, procedures and templates to create required records." },
    { kind: 'Indicator', page: 113, text: 'Consultants may review job descriptions and proof that staff received them, and ask staff to explain their responsibilities.' },
  ],
  wirelessSmokeAlarms: [
    { kind: 'Technical assistance', page: 127, text: 'All alarms must be listed and compatible as one wireless system, and activating any alarm must trigger every alarm in the home.' },
    { kind: 'Technical assistance', page: 126, text: 'Any change in licensee counts as a conversion. If you add on to a licensed home, only the addition has to meet the new-construction requirement.' },
    { kind: 'Indicator', page: 127, text: 'Consultants may check for a UL or ETL mark, review documentation that the devices work together, and set off one alarm to test the rest.' },
  ],
  staffRecords: [
    { kind: 'Technical assistance', page: 50, text: 'Records must be available at announced inspections. Electronic records are fine if the consultant gets prompt access.' },
    { kind: 'Technical assistance', page: 51, text: 'There is no minimum education requirement for direct care staff. If a school cannot verify education, document your attempts and keep what you have, such as a signed statement.' },
    { kind: 'Technical assistance', page: 52, text: "Personal references are acceptable if this is the person's first job." },
  ],
  admissionPolicy: [
    { kind: 'Technical assistance', page: 104, text: 'If your admission or discharge policy changes, tell your licensing consultant within 10 business days. The division offers templates for both policies.' },
  ],
  visitation: [
    { kind: 'Technical assistance', page: 14, text: 'Visiting nurses, hospice staff and clergy who stay to support a resident are not counted as occupants. Neither are family members staying with a hospice resident at the end of life.' },
  ],
  hygiene: [
    { kind: 'Technical assistance', page: 95, text: "Ways to help residents get supplies include buying items with the resident's own funds, helping them shop or order, working with family or guardians, and keeping common supplies in the home." },
    { kind: 'Technical assistance', page: 96, text: 'If a resident cannot or will not do laundry, you are responsible for making sure clean clothing is available.' },
  ],
  nutrition: [
    { kind: 'Technical assistance', page: 74, text: 'Compliance is judged on the 2020–2025 Dietary Guidelines, even if a newer edition is available.' },
    { kind: 'Technical assistance', page: 75, text: 'Chopped, pureed or texture-modified food and tube feeding count as special diets and must match a prescribed diet.' },
    { kind: 'Recommendation', page: 74, text: 'Involve residents in meal planning, and consider consulting a dietitian or nutritionist.' },
  ],
  foodService: [
    { kind: 'Technical assistance', page: 79, text: 'The 7-day discard limit does not apply to bottled condiments such as ketchup and mustard. Discard those on their expiration date, or sooner if spoiled.' },
    { kind: 'Technical assistance', page: 78, text: 'A thermometer display built into the refrigerator or freezer is acceptable if it shows a precise temperature.' },
    { kind: 'Indicator', page: 79, text: 'Utensils must be air-dried however they are washed, because towel drying may contaminate them.' },
  ],
  staffTraining: [
    { kind: 'Technical assistance', page: 30, text: 'You need a way to confirm competency, such as skills checklists, quizzes, performance evaluations or shadowing. Keep written proof in each staff record.' },
    { kind: 'Technical assistance', page: 33, text: 'The CPR skills portion must be completed in person. No one may work alone without being competent in CPR and first aid.' },
    { kind: 'Technical assistance', page: 31, text: 'New staff may shadow a fully trained staff member, but may never be left alone with residents before they are trained.' },
  ],
  healthScreening: [
    { kind: 'Technical assistance', page: 38, text: "The screening looks for signs, symptoms or known exposure to illnesses such as influenza and tuberculosis. It can be covered by the physician's signed health statement; otherwise you must do your own screening on hire." },
    { kind: 'Technical assistance', page: 39, text: 'Volunteers who do the work of direct care staff need the same screening. The division offers a Baseline Screening tool.' },
  ],
  minorStaff: [
    { kind: 'Recommendation', page: 29, text: 'Check with the applicable pay source that it allows payment for 16- and 17-year-old staff.' },
  ],
  furnishings: [
    { kind: 'Technical assistance', page: 72, text: 'Open shelving or racks do not count as a closet or wardrobe. A nightstand, baskets, bins or underbed storage do not count as a dresser.' },
  ],
  residentFunds: [
    { kind: 'Technical assistance', page: 45, text: "You may use the division's Resident Funds and Transactions template or your own form. Electronic forms are acceptable." },
    { kind: 'Technical assistance', page: 46, text: "Holding a debit card only for safekeeping is allowed if you do not know the PIN, have account access or manage the money. If you use the card for the resident, the $400 limit applies." },
  ],
  staffing: [
    { kind: 'Technical assistance', page: 39, text: 'Staff who sleep overnight can meet the ratio if they stay responsible for residents and can wake and help. Residents with frequent night needs may require additional awake staff.' },
    { kind: 'Technical assistance', page: 40, text: 'A staff member who floats between two facilities cannot count as the required minimum staff for both at the same time.' },
    { kind: 'Technical assistance', page: 39, text: 'A caregiver or aide hired by a resident or their representative does not count toward the ratio.' },
  ],
  evacuationAssessment: [
    { kind: 'Recommendation', page: 117, text: "Watch the division's Calculating Evacuation Scores (E Scores) training video." },
  ],
  discharge: [
    { kind: 'Technical assistance', page: 105, text: 'Residents cannot be discharged to homelessness or to any place without a specific, safe and identifiable address. An emergency room is not a discharge destination.' },
    { kind: 'Technical assistance', page: 105, text: 'Keep a copy of the written discharge notice in the resident record.' },
  ],
  incidents: [
    { kind: 'Technical assistance', page: 110, text: 'Expected and natural deaths, including those of hospice residents, do not need an incident report to the representative.' },
    { kind: 'Technical assistance', page: 110, text: 'Hospitalization means being admitted because of an unexpected and preventable illness or accident. An emergency room visit alone does not count.' },
  ],
  residentRights: [
    { kind: 'Technical assistance', page: 98, text: 'A locked fence around the whole facility limits freedom of movement and is not allowed without an approved rule variance.' },
    { kind: 'Technical assistance', page: 99, text: 'Recording in common areas requires written acknowledgment. A camera you install in a resident room should be for a medical or behavioral reason and needs an approved variance.' },
  ],
};
