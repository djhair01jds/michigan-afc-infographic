/**
 * The rules on which the December 19, 2025 edition of the AFC Technical Assistance Manual gives
 * technical assistance, indicators or recommendations, with the printed page each rule starts on.
 */
export interface GuidedRule {
  rule: string;
  title: string;
  page: number;
}

export const DECEMBER_RULE_COUNT = 73;

export const decemberGuidance: GuidedRule[] = [
  { rule: 'R 400.601', title: 'Definitions', page: 5 },
  { rule: 'R 400.605', title: 'Rule compliance; cooperation by applicant or licensee', page: 10 },
  { rule: 'R 400.607', title: 'Rule variance', page: 11 },
  { rule: 'R 400.611', title: 'Required information; fee; posting of license; change of information', page: 11 },
  { rule: 'R 400.615', title: 'Resident register', page: 14 },
  { rule: 'R 400.617', title: 'Records', page: 14 },
  { rule: 'R 400.619', title: 'Emergency preparedness plan', page: 15 },
  { rule: 'R 400.623', title: 'Applicant, licensee and administrator qualifications', page: 18 },
  { rule: 'R 400.627', title: 'Licensee and administrator training requirements', page: 24 },
  { rule: 'R 400.629', title: 'Direct care staff; qualifications and training', page: 25 },
  { rule: 'R 400.631', title: 'Health screenings', page: 33 },
  { rule: 'R 400.633', title: 'Staffing requirements', page: 34 },
  { rule: 'R 400.635', title: 'Fiscal ability and competence', page: 36 },
  { rule: 'R 400.637', title: 'Handling of resident funds and valuables', page: 36 },
  { rule: 'R 400.639', title: 'Staff records', page: 41 },
  { rule: 'R 400.641', title: 'Resident behavior interventions', page: 43 },
  { rule: 'R 400.643', title: 'Crisis intervention', page: 44 },
  { rule: 'R 400.645', title: 'Environmental health', page: 46 },
  { rule: 'R 400.647', title: 'Safety and maintenance of premises', page: 50 },
  { rule: 'R 400.649', title: 'Electrical service', page: 55 },
  { rule: 'R 400.651', title: 'Living space', page: 56 },
  { rule: 'R 400.653', title: 'Room temperature', page: 56 },
  { rule: 'R 400.655', title: 'Bathrooms', page: 57 },
  { rule: 'R 400.657', title: 'Bedrooms', page: 58 },
  { rule: 'R 400.659', title: 'Bedroom space', page: 59 },
  { rule: 'R 400.661', title: 'Bedroom furnishings', page: 60 },
  { rule: 'R 400.663', title: 'Nutrition', page: 62 },
  { rule: 'R 400.665', title: 'Food service', page: 64 },
  { rule: 'R 400.667', title: 'Laundry', page: 68 },
  { rule: 'R 400.671', title: 'Resident care', page: 68 },
  { rule: 'R 400.673', title: 'Use of assistive devices, therapeutic support', page: 70 },
  { rule: 'R 400.675', title: 'Resident medications', page: 73 },
  { rule: 'R 400.677', title: 'Resident hygiene, clothing', page: 81 },
  { rule: 'R 400.679', title: 'Resident recreation', page: 82 },
  { rule: 'R 400.681', title: 'Resident rights; licensee responsibilities', page: 82 },
  { rule: 'R 400.685', title: 'Resident admission, assessment plan and health care appraisal', page: 86 },
  { rule: 'R 400.687', title: 'Admission and discharge policy; house rules', page: 89 },
  { rule: 'R 400.689', title: 'Resident health care', page: 91 },
  { rule: 'R 400.691', title: 'Resident records', page: 93 },
  { rule: 'R 400.693', title: 'Incident notification, incident records', page: 94 },
  { rule: 'R 400.697', title: 'Resident transportation', page: 96 },
  { rule: 'R 400.701', title: 'Required personnel policies', page: 97 },
  { rule: 'R 400.715', title: 'Facility environment; fire safety (special certification)', page: 99 },
  { rule: 'R 400.717', title: 'Facility construction (licensed after March 27, 1980)', page: 101 },
  { rule: 'R 400.719', title: 'Interior finishes', page: 101 },
  { rule: 'R 400.721', title: 'Interior finishes: prohibited materials', page: 103 },
  { rule: 'R 400.723', title: 'Fire extinguishers (licensed after March 27, 1980)', page: 104 },
  { rule: 'R 400.725', title: 'Means of egress (licensed after March 27, 1980)', page: 104 },
  { rule: 'R 400.727', title: 'Smoke detection equipment (licensed after March 27, 1980)', page: 106 },
  { rule: 'R 400.729', title: 'Heating equipment', page: 109 },
  { rule: 'R 400.731', title: 'Flame-producing equipment; enclosures', page: 111 },
  { rule: 'R 400.733', title: 'Facility construction (licensed on or before March 27, 1980)', page: 113 },
  { rule: 'R 400.735', title: 'Interior finishes and materials', page: 114 },
  { rule: 'R 400.737', title: 'Means of egress (licensed on or before March 27, 1980)', page: 114 },
  { rule: 'R 400.739', title: 'Heating', page: 116 },
  { rule: 'R 400.741', title: 'Fire extinguishers (licensed on or before March 27, 1980)', page: 117 },
];
