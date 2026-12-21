import React, { useState } from 'react';
import { LucideIcon, AlertTriangle, CheckCircle, Clock, DollarSign, Users, FileText, Shield, Home, Building, Building2, Warehouse, ArrowRight, TrendingUp, Minus, Scale, BookOpen, UserCheck, ClipboardList, GraduationCap, Stethoscope, Bell, UserPlus, Shirt, Tag, Bed, Accessibility } from 'lucide-react';
import ManualGuidance from './ManualGuidance';
import ManualUpdates from './ManualUpdates';
import SatisfactionQuestion from './SatisfactionQuestion';
import SourceDocuments from './SourceDocuments';
import ViewNav from './ViewNav';
import { useHashView } from './useHashView';
import { GuidanceTopic, MANUAL_EDITION, MANUAL_URL, RULESET_URL } from '../data/manual';

type FacilityType = 'family' | 'small' | 'large' | 'congregate';

interface RuleCard {
  id: string;
  icon: LucideIcon;
  title: string;
  oldRule: string;
  oldRuleUrl: string;
  newRule: string;
  newRuleUrl: string;
  oldText: string;
  newText: string;
  impact: 'high' | 'medium' | 'beneficial' | 'none';
  visual: { old: string; new: string };
  timeline: string;
  cost: string;
  action: string;
  source: string;
  /** Omitted when the manual adds no guidance to the rule. */
  guidance?: GuidanceTopic;
}

const AFCRulesInfographic = () => {
  const view = useHashView();
  const [selectedFacility, setSelectedFacility] = useState<FacilityType>('small');
  const [expandedChange, setExpandedChange] = useState<string | null>(null);
  const [hasOpenedContent, setHasOpenedContent] = useState(false);

  const facilityTypes = {
    family: {
      name: "Family Home",
      icon: Home,
      capacity: "Up to 6 residents",
      color: "blue",
      gradient: "from-blue-400 to-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-300",
      textColor: "text-blue-900",
      illustration: "🏠"
    },
    small: {
      name: "Small Group Home",
      icon: Building,
      capacity: "Up to 12 residents",
      color: "green",
      gradient: "from-green-400 to-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-300",
      textColor: "text-green-900",
      illustration: "🏘️"
    },
    large: {
      name: "Large Group Home",
      icon: Building2,
      capacity: "13-20 residents",
      color: "purple",
      gradient: "from-purple-400 to-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-300",
      textColor: "text-purple-900",
      illustration: "🏢"
    },
    congregate: {
      name: "Congregate Facility",
      icon: Warehouse,
      capacity: "21+ residents",
      color: "orange",
      gradient: "from-orange-400 to-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-300",
      textColor: "text-orange-900",
      illustration: "🏛️"
    }
  };

  const detailedChanges: Record<FacilityType, RuleCard[]> = {
    family: [
      // HIGH IMPACT
      {
        id: 'family-training-required',
        icon: GraduationCap,
        title: "AFC New Provider Training Required",
        oldRule: "No equivalent",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.627(1)-(2)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "No licensee training requirement in the family home rules",
        newText: "Licensees and administrators must complete the department's AFC New Provider Training within 6 months of the initial license or of being hired. Anyone with proof of completing it before does not repeat it. 16 hours of annual training (or 6 college credit hours, or a mix) is also required.",
        impact: "high",
        visual: { old: "📋 No Training", new: "🎓 Mandatory Training" },
        timeline: "6 months from license/hire",
        cost: "$0 (free training)",
        action: "Complete AFC New Provider Training within 6 months; keep proof of completion; plan 16 hours of training each license year",
        source: "LARA Key Highlight #1",
        guidance: 'newProviderTraining'
      },
      {
        id: 'family-emergency-prep',
        icon: Bell,
        title: "Emergency Preparedness Plan (All-Hazards)",
        oldRule: "R 400.1438",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.619",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Required evacuation plan, posted procedures, 4 fire drills/year (2 during sleeping hours), and staff/resident familiarity",
        newText: "Written plan covering fire, medical, weather, extended utility outage and other emergencies, including where residents will receive care if the facility can't be used, plus a written fire safety plan. Staff are trained on hire and retrained quarterly. The plan is practiced at least once a quarter on each shift (7am-3pm, 3pm-11pm, 11pm-7am). Training and practice records are kept 2 years.",
        impact: "high",
        visual: { old: "📅 4 Drills/Year (Fire)", new: "📅 All-Hazards, Per Shift, Quarterly" },
        timeline: "Quarterly (every 3 months)",
        cost: "Staff time",
        action: "Write or update the emergency preparedness and fire safety plans; name who does what, who to notify, evacuation routes and each resident's special assistance; post routes with a floor plan; train staff on hire and quarterly; practice each quarter on every shift; keep records 2 years",
        source: "LARA Key Highlight #16 + MDHHS Emergency Planning Toolkit",
        guidance: 'emergencyPreparedness'
      },
      {
        id: 'family-personnel',
        icon: ClipboardList,
        title: "Personnel Policies Required if You Employ Staff",
        oldRule: "R 400.1404",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.617(1)(i), R 400.639(1)(i), R 400.701(1), (3)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "No specific written personnel policy requirements for family homes",
        newText: "Family homes that employ staff must keep written personnel policies and procedures, and each staff record must show that the person received the policies and a job description. LARA's Key Highlights list the R 400.701 policies for these homes: mandatory reporting, prohibited practices, confidentiality, training, resident rights, and how the act and rules are reviewed with staff. Family homes with no staff are excluded.",
        impact: "high",
        visual: { old: "📝 None Required", new: "📋 Policies + Job Descriptions (Homes With Staff)" },
        timeline: "If you employ staff",
        cost: "$0-500",
        action: "If you employ staff: write the personnel policies and a job description for each position; give both to staff; keep signed proof of receipt in each staff record",
        source: "LARA Key Highlight #10",
        guidance: 'familyPersonnelPolicies'
      },
      {
        id: 'family-fire',
        icon: Shield,
        title: "Smoke Alarms: Wired or Wireless System",
        oldRule: "R 400.1437",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.727(6)-(7)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "At least 1 single-station smoke detector between sleeping areas and the rest of the home, on each occupied floor, in the basement, and near flame- or heat-producing equipment",
        newText: "For new construction, conversions, or changes of license type, smoke alarms must be powered by the building's electrical system, or be a wireless system that meets NFPA 72 (2019 edition, section 29.10.8.1 et seq.). Applies to family homes and small group homes with 6 or fewer residents licensed after March 27, 1980.",
        impact: "high",
        visual: { old: "🔋 Single-Station Detectors", new: "🔌 Wired or Wireless NFPA 72" },
        timeline: "For new construction/conversions",
        cost: "$200-800",
        action: "For new construction, a conversion or a change of license type, install building-powered alarms or a listed wireless interconnected system on every level",
        source: "LARA Key Highlight #7",
        guidance: 'wirelessSmokeAlarms'
      },
      // MEDIUM IMPACT
      {
        id: 'family-staff-records',
        icon: FileText,
        title: "Staff Records Requirements",
        oldRule: "No equivalent",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.639(1)-(3)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "The family home rules had no staff record requirement",
        newText: "If you employ staff, each record must contain: name, address, phone and Social Security number; any professional license; driver's license if they transport residents; proof of age; experience, education and training; at least 2 reference checks; employment dates; health information; and proof they received personnel policies and a job description. Keep records 2 years after employment ends, and daily work schedules 90 days.",
        impact: "medium",
        visual: { old: "📄 None Required", new: "📁 Complete Personnel Files" },
        timeline: "If you employ staff",
        cost: "$0",
        action: "Set up a file for each staff member with every item in R 400.639(1); document attempts if references can't be reached; keep daily schedules for 90 days",
        source: "LARA Key Highlight #9",
        guidance: 'staffRecords'
      },
      {
        id: 'family-admission-discharge',
        icon: FileText,
        title: "Admission & Discharge Policy Required",
        oldRule: "No written policy required",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.687(1)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "No formal written admission and discharge policy required for family homes",
        newText: "Must have written admission and discharge policy; policy must be made available to residents and their designated representatives",
        impact: "medium",
        visual: { old: "📝 Informal Process", new: "📋 Written Policy Required" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Develop written admission and discharge policy; make available to all residents and representatives",
        source: "LARA Key Highlight #12",
        guidance: 'admissionPolicy'
      },
      {
        id: 'family-visitation',
        icon: Users,
        title: "Visitation & Overnight Guest Policy",
        oldRule: "No written policy required",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.687(3), R 400.613(3)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Residents had the right to receive visitors at reasonable times, but no written visitation policy was required",
        newText: "Written visitation policy required, including whether overnight visitors are allowed. A roommate must consent to an overnight visitor in a semi-private room. An overnight visitor counts as an occupant, and total occupants can't be more than 6 over the licensed capacity.",
        impact: "medium",
        visual: { old: "👥 No Written Policy", new: "📋 Written Policy + Consent" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Write a visitation policy that covers overnight visitors, roommate consent and the occupant limit",
        source: "LARA Key Highlight #3",
        guidance: 'visitation'
      },
      {
        id: 'family-wheelchair-ramps',
        icon: Accessibility,
        title: "Wheelchair Accessibility Requirements",
        oldRule: "R 400.1439",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.725(5)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "At least 1 ramp at a primary exit from the first floor for homes with residents who regularly require wheelchairs",
        newText: "Homes with residents who regularly require wheelchairs must have ramps at 2 approved means of egress from the first floor. A ramp isn't needed where the exit door is level with the walkway. Ramps built on or after November 3, 2025 must also comply with R 400.647(10).",
        impact: "medium",
        visual: { old: "♿ 1 Ramp", new: "♿ 2 Ramps Required" },
        timeline: "If applicable",
        cost: "$2,000-10,000+",
        action: "If you serve wheelchair users, provide ramps (or level exits) at 2 approved first-floor exits",
        source: "LARA Key Highlight #14"
      },
      {
        id: 'family-hygiene',
        icon: Shirt,
        title: "Hygiene & Clothing Requirements",
        oldRule: "R 400.1420",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.677(1)-(3)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Opportunity for daily bathing, shaving, grooming and laundering clothes; no list of supplies",
        newText: "Residents must be offered daily bathing or showering, shaving, oral care, grooming and peri-care, and must bathe at least weekly. These supplies must be available: deodorant, feminine hygiene products, razors and shaving cream, shampoo, soap, toothpaste, toothbrushes and toilet paper. Licensees must help residents get clothing that fits, is clean and suits the season.",
        impact: "medium",
        visual: { old: "🧴 No Supply List", new: "🧴 8 Listed Supplies" },
        timeline: "In effect since Nov 3, 2025",
        cost: "Variable",
        action: "Check that all 8 listed supplies are available to every resident; plan how you'll help residents who can't get supplies or clothing themselves",
        source: "LARA Key Highlight #2",
        guidance: 'hygiene'
      },
      {
        id: 'family-nutrition-standards',
        icon: ClipboardList,
        title: "Updated Nutrition Standards",
        oldRule: "R 400.1419 (legacy)",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.663",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "3 meals/day, ≤14 hours between evening and morning meal; menus required only upon departmental direction; older USDA/RDA-era nutrition references; special diets prescribed by physician only",
        newText: "DGA 2020–2025 standard adopted; weekly written/posted menus required; substitutions documented; menu records (incl. special diets) kept 90 days; prescribed diets accepted from appropriately licensed health care professional",
        impact: "medium",
        visual: { old: "🍽️ RDA-era + Physician-Only Diets", new: "📋 DGA 2020-2025 + Weekly Menus" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Update nutrition policy to DGA 2020–2025; implement weekly menu planning + posting + substitution documentation; keep menus 90 days; update special diet prescribing from physician-only to any appropriately licensed health care professional",
        source: "LARA Key Highlight #11",
        guidance: 'nutrition'
      },
      {
        id: 'family-food-service',
        icon: Tag,
        title: "Additional Food Service Requirements",
        oldRule: "R 400.1419(2), R 400.1425 (legacy)",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.665",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "General food safety: proper preparation, serving, sanitation, and safety required",
        newText: "Cold food at 40°F or below and hot food at 140°F or above; thermometers in refrigerators and freezers. Food removed from its original packaging must be labeled with the opened or prepared date and a discard date. Perishable food must be discarded within 7 days, counting the opening or preparation day as day 1. If a resident has a known allergy, the label must say the food contains that allergen. Utensils and equipment must be air dried after each use.",
        impact: "medium",
        visual: { old: "📦 General Safety", new: "🏷️ Label + Temp + Date (7-day max)" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0 (labels + thermometers)",
        action: "Implement food labeling system; install refrigerator/freezer thermometers; train staff on 7-day discard rule + allergen labeling + air-drying utensils",
        source: "LARA Key Highlight #11",
        guidance: 'foodService'
      },
      {
        id: 'family-training',
        icon: BookOpen,
        title: "Staff Training Enhanced",
        oldRule: "No equivalent",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.629(5)-(7)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "The family home rules did not list training topics for staff",
        newText: "Direct care staff must be trained and competent in 9 areas before doing those tasks on their own: reporting requirements; first aid; CPR with a hands-on demonstration; personal care, supervision and protection; resident rights; safety and fire prevention; preventing and containing communicable diseases; food safety; nutrition and special diets. Training must be documented in each staff record.",
        impact: "medium",
        visual: { old: "📚 No Topic List", new: "📚 9 Topics" },
        timeline: "Before staff work independently",
        cost: "$50-200/staff",
        action: "Train direct care staff in all 9 areas and confirm competency before they work independently; document the training",
        source: "LARA Key Highlight #8",
        guidance: 'staffTraining'
      },
      // BENEFICIAL
      {
        id: 'family-tb-eliminated',
        icon: Stethoscope,
        title: "TB Testing No Longer Mandatory",
        oldRule: "R 400.1405(3)",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.631(5)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Licensee and each responsible person had to show they were free from communicable tuberculosis, verified every 3 years",
        newText: "Instead of required TB tests, licensees must document a baseline screening for communicable diseases and any records of illness on hiring. Staff may have direct contact with residents or food only when noninfectious or with proper precautions.",
        impact: "beneficial",
        visual: { old: "💉 TB Check Every 3 Years", new: "📋 Baseline Screening" },
        timeline: "On hiring",
        cost: "Cost savings",
        action: "Do and document a baseline screening for each new hire; follow health care professional or local health department guidance if a communicable disease is identified",
        source: "LARA Key Highlight #6",
        guidance: 'healthScreening'
      },
      {
        id: 'family-teen-staff',
        icon: UserPlus,
        title: "Can Now Hire 16-17 Year Olds",
        oldRule: "Staff must be 18+",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.629(2)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "All direct care staff must be 18 years or older",
        newText: "16- and 17-year-olds may be direct care staff and count toward the ratio if: a fully trained direct care staff member who is at least 18 directly supervises them on site; they don't transport residents or give medication; they meet all training requirements for their duties; and a parent consents to the background check.",
        impact: "beneficial",
        visual: { old: "👤 18+ Only", new: "👥 16+ with Conditions" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "If hiring 16- or 17-year-olds: get parental consent, schedule a fully trained adult on site, complete training, and keep them off medication and transport",
        source: "LARA Key Highlight #4",
        guidance: 'minorStaff'
      },
      {
        id: 'family-furniture',
        icon: Bed,
        title: "Residents May Use Their Own Furniture",
        oldRule: "Licensee must provide furnishings",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.661(3)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Licensee required to provide all bedroom furnishings per rule specifications",
        newText: "The licensee may allow a resident to use their own bedroom furnishings in place of the required bed, mattress, closet space, dresser and chair",
        impact: "beneficial",
        visual: { old: "🛏️ Facility Provides", new: "🛋️ Own Furniture Allowed" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Decide whether you'll allow resident furniture and reflect it in your admission policy; you still provide anything the resident doesn't bring",
        source: "LARA Key Highlight #13",
        guidance: 'furnishings'
      },
      {
        id: 'family-funds',
        icon: DollarSign,
        title: "Resident Funds Increased & Simplified",
        oldRule: "R 400.1421",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.637(4)(7)(8)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "No more than $200 in money and valuables held per resident, outside trust accounts; no set amount for immediate access; department form required unless a substitute was approved in writing",
        newText: "No more than $400 per resident held outside bank accounts after charges are paid; immediate access to at least $40; full amount within 5 days of a request. Licensees may use their own form to record funds and transactions.",
        impact: "beneficial",
        visual: { old: "💵 $200 + Department Form", new: "💰 $400/$40 + Custom Forms" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Update resident care agreements; may create custom tracking forms; increase petty cash limits",
        source: "LARA Key Highlight #5",
        guidance: 'residentFunds'
      },
      // NO CHANGE
      {
        id: 'family-admin',
        icon: UserCheck,
        title: "Administrator Not Required",
        oldRule: "No specific requirement",
        oldRuleUrl: "/family_home_rules.pdf",
        newRule: "R 400.625, R 400.699",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Family homes did not require a designated administrator",
        newText: "Family homes are not required to have an administrator. All other facility types must have one.",
        impact: "none",
        visual: { old: "👤 Licensee Only", new: "👤 Licensee Only" },
        timeline: "N/A",
        cost: "$0",
        action: "No action required",
        source: "R 400.625 and R 400.699; October 2026 manual, p. 28 and 112"
      }
    ],
    small: [
      // HIGH IMPACT
      {
        id: 'small-training-required',
        icon: GraduationCap,
        title: "AFC New Provider Training Required",
        oldRule: "R 400.14203",
        oldRuleUrl: "/small_group_home_rules.pdf",
        newRule: "R 400.627(1)-(2)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "16 hours of annual training (or 6 college credit hours), but no AFC New Provider Training requirement",
        newText: "Licensees and administrators must complete the department's AFC New Provider Training within 6 months of the initial license or of being hired. Anyone with proof of completing it before does not repeat it. 16 hours of annual training (or 6 college credit hours, or a mix) is also required.",
        impact: "high",
        visual: { old: "📋 Annual Training Only", new: "🎓 Mandatory Training" },
        timeline: "6 months from license/hire",
        cost: "$0 (free training)",
        action: "Complete AFC New Provider Training within 6 months; keep proof of completion; plan 16 hours of training each license year",
        source: "LARA Key Highlight #1",
        guidance: 'newProviderTraining'
      },
      {
        id: 'small-emergency-prep',
        icon: Bell,
        title: "Emergency Preparedness Plan (All-Hazards)",
        oldRule: "R 400.14318",
        oldRuleUrl: "/small_group_home_rules.pdf",
        newRule: "R 400.619",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Written emergency procedure and evacuation plan for fire, medical and severe weather emergencies, practiced at least once per quarter during daytime, evening and sleeping hours",
        newText: "Written plan covering fire, medical, weather, extended utility outage and other emergencies, including where residents will receive care if the facility can't be used, plus a written fire safety plan. Staff are trained on hire and retrained quarterly. The plan is practiced at least once a quarter on each shift (7am-3pm, 3pm-11pm, 11pm-7am). Training and practice records are kept 2 years.",
        impact: "high",
        visual: { old: "📅 Quarterly (Fire, Medical, Weather)", new: "📅 All-Hazards, Per Shift, Quarterly" },
        timeline: "Quarterly (every 3 months)",
        cost: "Staff time",
        action: "Write or update the emergency preparedness and fire safety plans; name who does what, who to notify, evacuation routes and each resident's special assistance; post routes with a floor plan; train staff on hire and quarterly; practice each quarter on every shift; keep records 2 years",
        source: "LARA Key Highlight #16 + MDHHS Emergency Planning Toolkit",
        guidance: 'emergencyPreparedness'
      },
      {
        id: 'small-training',
        icon: BookOpen,
        title: "Enhanced Staff Training Requirements",
        oldRule: "R 400.14204",
        oldRuleUrl: "/small_group_home_rules.pdf",
        newRule: "R 400.629(5)-(7)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Staff had to be competent in 7 areas: reporting requirements, first aid, CPR, personal care, resident rights, safety and fire prevention, and communicable disease prevention",
        newText: "Two areas added: food safety, and nutrition and special diets. CPR training must include a hands-on demonstration, and disease prevention must cover recognizing signs of illness. The full list: reporting requirements; first aid; CPR with a hands-on demonstration; personal care, supervision and protection; resident rights; safety and fire prevention; preventing and containing communicable diseases; food safety; nutrition and special diets.",
        impact: "high",
        visual: { old: "📚 7 Topics", new: "📚 9 Topics" },
        timeline: "Before staff work independently",
        cost: "$100-300/staff",
        action: "Add food safety and nutrition training; confirm CPR training is hands-on; document competency in all 9 areas",
        source: "R 400.629(5); October 2026 manual, p. 30-35",
        guidance: 'staffTraining'
      },
      // MEDIUM IMPACT
      {
        id: 'small-visitation',
        icon: Users,
        title: "Visitation & Overnight Guest Policy",
        oldRule: "No written policy required",
        oldRuleUrl: "/small_group_home_rules.pdf",
        newRule: "R 400.687(3), R 400.613(3)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Residents had the right to receive visitors at reasonable times, but no written visitation policy was required",
        newText: "Written visitation policy required, including whether overnight visitors are allowed. A roommate must consent to an overnight visitor in a semi-private room. An overnight visitor counts as an occupant, and total occupants can't be more than 6 over the licensed capacity.",
        impact: "medium",
        visual: { old: "👥 No Written Policy", new: "📋 Written Policy + Consent" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Write a visitation policy that covers overnight visitors, roommate consent and the occupant limit",
        source: "LARA Key Highlight #3",
        guidance: 'visitation'
      },
      {
        id: 'small-hygiene',
        icon: Shirt,
        title: "Hygiene & Clothing Requirements",
        oldRule: "R 400.14314",
        oldRuleUrl: "/small_group_home_rules.pdf",
        newRule: "R 400.677(1)-(3)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Daily bathing, oral and personal hygiene, and bathing at least weekly; no list of supplies",
        newText: "Residents must be offered daily bathing or showering, shaving, oral care, grooming and peri-care, and must bathe at least weekly. These supplies must be available: deodorant, feminine hygiene products, razors and shaving cream, shampoo, soap, toothpaste, toothbrushes and toilet paper. Licensees must help residents get clothing that fits, is clean and suits the season.",
        impact: "medium",
        visual: { old: "🧴 No Supply List", new: "🧴 8 Listed Supplies" },
        timeline: "In effect since Nov 3, 2025",
        cost: "Variable",
        action: "Check that all 8 listed supplies are available to every resident; plan how you'll help residents who can't get supplies or clothing themselves",
        source: "LARA Key Highlight #2",
        guidance: 'hygiene'
      },
      {
        id: 'small-nutrition-standards',
        icon: ClipboardList,
        title: "Updated Nutrition Standards",
        oldRule: "R 400.14313 (legacy)",
        oldRuleUrl: "/small_group_home_rules.pdf",
        newRule: "R 400.663",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Weekly menus + posting required; menus kept 1 calendar year; older RDA-era nutrition references; prescribed diets required physician authorization",
        newText: "DGA 2020–2025 standard adopted; weekly menus + posting + substitution documentation continues; menu records reduced to 90 days retention; prescribed diets now accepted from appropriately licensed health care professional",
        impact: "medium",
        visual: { old: "📋 RDA + 1-Year Records + Physician-Only", new: "📋 DGA 2020-2025 + 90-Day Records" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Align menus to DGA 2020–2025; reduce menu retention to 90 days; update special diet workflow from physician-only to accept orders from any appropriately licensed health care professional",
        source: "LARA Key Highlight #11",
        guidance: 'nutrition'
      },
      {
        id: 'small-food-service',
        icon: Tag,
        title: "Additional Food Service Requirements",
        oldRule: "R 400.14402 (legacy)",
        oldRuleUrl: "/small_group_home_rules.pdf",
        newRule: "R 400.665",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Safe food sources, contamination protection, 40°F/140°F temperature controls, thermometers, equipment/utensil sanitation, clean food-prep surfaces required",
        newText: "Earlier temperature and sanitation controls continue. Food removed from its original packaging must be labeled with the opened or prepared date and a discard date. Perishable food must be discarded within 7 days, counting the opening or preparation day as day 1. If a resident has a known allergy, the label must say the food contains that allergen. Utensils and equipment must be air dried after each use.",
        impact: "medium",
        visual: { old: "🌡️ Temps + Sanitation", new: "🏷️ Label + Date + Allergen" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0 (labels)",
        action: "Implement labeling/discard dating for repackaged perishables; add allergen labeling; continue temperature + sanitation controls",
        source: "LARA Key Highlight #11",
        guidance: 'foodService'
      },
      // BENEFICIAL
      {
        id: 'small-tb-eliminated',
        icon: Stethoscope,
        title: "TB Testing No Longer Mandatory",
        oldRule: "R 400.14205(4)-(5)",
        oldRuleUrl: "/small_group_home_rules.pdf",
        newRule: "R 400.631(5)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Licensee, administrator, staff and household members had to be tested for tuberculosis, with results verified every 3 years",
        newText: "Instead of required TB tests, licensees must document a baseline screening for communicable diseases and any records of illness on hiring. Staff may have direct contact with residents or food only when noninfectious or with proper precautions.",
        impact: "beneficial",
        visual: { old: "💉 TB Test Every 3 Years", new: "📋 Baseline Screening" },
        timeline: "On hiring",
        cost: "Cost savings",
        action: "Do and document a baseline screening for each new hire; follow health care professional or local health department guidance if a communicable disease is identified",
        source: "LARA Key Highlight #6",
        guidance: 'healthScreening'
      },
      {
        id: 'small-teen-staff',
        icon: UserPlus,
        title: "Can Now Hire 16-17 Year Olds",
        oldRule: "Staff must be 18+",
        oldRuleUrl: "/small_group_home_rules.pdf",
        newRule: "R 400.629(2)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "All direct care staff must be 18 years or older",
        newText: "16- and 17-year-olds may be direct care staff and count toward the ratio if: a fully trained direct care staff member who is at least 18 directly supervises them on site; they don't transport residents or give medication; they meet all training requirements for their duties; and a parent consents to the background check.",
        impact: "beneficial",
        visual: { old: "👤 18+ Only", new: "👥 16+ with Conditions" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "If hiring 16- or 17-year-olds: get parental consent, schedule a fully trained adult on site, complete training, and keep them off medication and transport",
        source: "LARA Key Highlight #4",
        guidance: 'minorStaff'
      },
      {
        id: 'small-furniture',
        icon: Bed,
        title: "Residents May Use Their Own Furniture",
        oldRule: "Licensee must provide furnishings",
        oldRuleUrl: "/small_group_home_rules.pdf",
        newRule: "R 400.661(3)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Licensee required to provide all bedroom furnishings per rule specifications",
        newText: "The licensee may allow a resident to use their own bedroom furnishings in place of the required bed, mattress, closet space, dresser and chair",
        impact: "beneficial",
        visual: { old: "🛏️ Facility Provides", new: "🛋️ Own Furniture Allowed" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Decide whether you'll allow resident furniture and reflect it in your admission policy; you still provide anything the resident doesn't bring",
        source: "LARA Key Highlight #13",
        guidance: 'furnishings'
      },
      {
        id: 'small-funds',
        icon: DollarSign,
        title: "Resident Funds Increased & Simplified",
        oldRule: "R 400.14315",
        oldRuleUrl: "/small_group_home_rules.pdf",
        newRule: "R 400.637(4)(7)(8)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "No more than $200 in resident funds outside bank accounts; immediate access to at least $20; department form required unless a substitute was approved in writing",
        newText: "No more than $400 per resident held outside bank accounts after charges are paid; immediate access to at least $40; full amount within 5 days of a request. Licensees may use their own form to record funds and transactions.",
        impact: "beneficial",
        visual: { old: "💵 $200/$20 + Mandated Forms", new: "💰 $400/$40 + Custom Forms" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Update resident care agreements; may create custom tracking forms; increase petty cash limits",
        source: "LARA Key Highlight #5",
        guidance: 'residentFunds'
      },
      {
        id: 'small-dietary',
        icon: Scale,
        title: "Updated Dietary Guidelines & Simplified Records",
        oldRule: "R 400.14313",
        oldRuleUrl: "/small_group_home_rules.pdf",
        newRule: "R 400.663(4) & (7)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Meals followed 1980 recommended dietary allowances; menu records kept 1 calendar year",
        newText: "Meals must follow the Dietary Guidelines for Americans, 2020-2025; menus are written at least 1 week in advance and posted; menu records are kept 90 days instead of 1 year",
        impact: "beneficial",
        visual: { old: "📋 1980 Standards + 1-Year Records", new: "📊 2020-2025 Standards + 90-Day Records" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Update menu planning to 2020-2025 guidelines; reduce menu record retention to 90 days",
        source: "LARA Key Highlight #15",
        guidance: 'nutrition'
      },
      {
        id: 'small-fire-wireless',
        icon: Shield,
        title: "Fire Safety - Wireless Systems Allowed",
        oldRule: "R 400.14505(6)",
        oldRuleUrl: "/fire_safety_rules_family_small.pdf",
        newRule: "R 400.727(6)-(7)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "For new construction, conversions and changes of category, smoke detectors had to be powered by the building's electrical system",
        newText: "For new construction, conversions, or changes of license type, smoke alarms must be powered by the building's electrical system, or be a wireless system that meets NFPA 72 (2019 edition, section 29.10.8.1 et seq.). Applies to family homes and small group homes with 6 or fewer residents licensed after March 27, 1980.",
        impact: "beneficial",
        visual: { old: "🔌 Hardwired Only", new: "🔌 Hardwired or Wireless NFPA 72" },
        timeline: "For new construction/conversions",
        cost: "$500-1,500",
        action: "Consider a listed wireless interconnected system for new construction or conversions; confirm it meets NFPA 72 (2019)",
        source: "LARA Key Highlight #7",
        guidance: 'wirelessSmokeAlarms'
      },
      // NO CHANGE
      {
        id: 'small-personnel',
        icon: ClipboardList,
        title: "Written Personnel Policies (Little Change)",
        oldRule: "R 400.14207",
        oldRuleUrl: "/small_group_home_rules.pdf",
        newRule: "R 400.701(1)-(4)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Written policies already required on mandatory reporting, prohibited practices, confidentiality, training, resident rights, and reviewing the licensing statute and rules; job descriptions also required",
        newText: "Same six policy areas and job descriptions. Training policies must now include understanding the act and these rules, and rule reviews must include staff. Staff and volunteers must receive the policies on hire or appointment, with proof kept in their record.",
        impact: "none",
        visual: { old: "📋 6 Policy Areas", new: "📋 Same 6 Policy Areas" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0-500",
        action: "Check that your training policy covers understanding the act and rules, and that every staff record shows receipt of policies and job description",
        source: "R 400.701; October 2026 manual, p. 112-113",
        guidance: 'personnelPolicies'
      },
      {
        id: 'small-ratios',
        icon: Users,
        title: "Staffing Ratio (No Change)",
        oldRule: "R 400.14206",
        oldRuleUrl: "/small_group_home_rules.pdf",
        newRule: "R 400.633(1)(b)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "At least 1 direct care staff to 12 residents, counting children under 12, with enough staff on duty at all times to meet residents' needs",
        newText: "At least 1 direct care staff to 12 residents at all times, and always enough staff to meet each resident's assessment plan, health care appraisal and care agreement. Children under 12 in the household count as residents. The rule doesn't set a number of awake staff.",
        impact: "none",
        visual: { old: "👤 1:12", new: "👤 1:12 Minimum" },
        timeline: "N/A",
        cost: "$0",
        action: "No change to the minimum; review staffing whenever residents' needs change, especially at night",
        source: "R 400.633; October 2026 manual, p. 39-41",
        guidance: 'staffing'
      }
    ],
    large: [
      // HIGH IMPACT
      {
        id: 'large-training-required',
        icon: GraduationCap,
        title: "AFC New Provider Training Required",
        oldRule: "R 400.15203",
        oldRuleUrl: "/large_group_home_rules.pdf",
        newRule: "R 400.627(1)-(2)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "16 hours of annual training (or 6 college credit hours), but no AFC New Provider Training requirement",
        newText: "Licensees and administrators must complete the department's AFC New Provider Training within 6 months of the initial license or of being hired. Anyone with proof of completing it before does not repeat it. 16 hours of annual training (or 6 college credit hours, or a mix) is also required.",
        impact: "high",
        visual: { old: "📋 Annual Training Only", new: "🎓 Mandatory Training" },
        timeline: "6 months from license/hire",
        cost: "$0 (free training)",
        action: "Complete AFC New Provider Training within 6 months; keep proof of completion; plan 16 hours of training each license year",
        source: "LARA Key Highlight #1",
        guidance: 'newProviderTraining'
      },
      {
        id: 'large-emergency-prep',
        icon: Bell,
        title: "Emergency Preparedness Plan (All-Hazards)",
        oldRule: "R 400.15318",
        oldRuleUrl: "/large_group_home_rules.pdf",
        newRule: "R 400.619",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Written emergency procedure and evacuation plan for fire, medical and severe weather emergencies, practiced at least once per quarter during daytime, evening and sleeping hours",
        newText: "Written plan covering fire, medical, weather, extended utility outage and other emergencies, including where residents will receive care if the facility can't be used, plus a written fire safety plan. Staff are trained on hire and retrained quarterly. The plan is practiced at least once a quarter on each shift (7am-3pm, 3pm-11pm, 11pm-7am). Training and practice records are kept 2 years.",
        impact: "high",
        visual: { old: "📅 Quarterly (Fire, Medical, Weather)", new: "📅 All-Hazards, Per Shift, Quarterly" },
        timeline: "Quarterly (every 3 months)",
        cost: "Staff time",
        action: "Write or update the emergency preparedness and fire safety plans; name who does what, who to notify, evacuation routes and each resident's special assistance; post routes with a floor plan; train staff on hire and quarterly; practice each quarter on every shift; keep records 2 years",
        source: "LARA Key Highlight #16 + MDHHS Emergency Planning Toolkit",
        guidance: 'emergencyPreparedness'
      },
      {
        id: 'large-training',
        icon: BookOpen,
        title: "Enhanced Staff Training Requirements",
        oldRule: "R 400.15204",
        oldRuleUrl: "/large_group_home_rules.pdf",
        newRule: "R 400.629(5)-(7)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Staff had to be competent in 7 areas: reporting requirements, first aid, CPR, personal care, resident rights, safety and fire prevention, and communicable disease prevention",
        newText: "Two areas added: food safety, and nutrition and special diets. CPR training must include a hands-on demonstration, and disease prevention must cover recognizing signs of illness. The full list: reporting requirements; first aid; CPR with a hands-on demonstration; personal care, supervision and protection; resident rights; safety and fire prevention; preventing and containing communicable diseases; food safety; nutrition and special diets.",
        impact: "high",
        visual: { old: "📚 7 Topics", new: "📚 9 Topics" },
        timeline: "Before staff work independently",
        cost: "$100-300/staff",
        action: "Add food safety and nutrition training; confirm CPR training is hands-on; document competency in all 9 areas",
        source: "R 400.629(5); October 2026 manual, p. 30-35",
        guidance: 'staffTraining'
      },
      // MEDIUM IMPACT
      {
        id: 'large-visitation',
        icon: Users,
        title: "Visitation & Overnight Guest Policy",
        oldRule: "No written policy required",
        oldRuleUrl: "/large_group_home_rules.pdf",
        newRule: "R 400.687(3), R 400.613(3)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Residents had the right to receive visitors at reasonable times, but no written visitation policy was required",
        newText: "Written visitation policy required, including whether overnight visitors are allowed. A roommate must consent to an overnight visitor in a semi-private room. An overnight visitor counts as an occupant, and total occupants can't be more than 6 over the licensed capacity.",
        impact: "medium",
        visual: { old: "👥 No Written Policy", new: "📋 Written Policy + Consent" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Write a visitation policy that covers overnight visitors, roommate consent and the occupant limit",
        source: "LARA Key Highlight #3",
        guidance: 'visitation'
      },
      {
        id: 'large-hygiene',
        icon: Shirt,
        title: "Hygiene & Clothing Requirements",
        oldRule: "R 400.15314",
        oldRuleUrl: "/large_group_home_rules.pdf",
        newRule: "R 400.677(1)-(3)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Daily bathing, oral and personal hygiene, and bathing at least weekly; no list of supplies",
        newText: "Residents must be offered daily bathing or showering, shaving, oral care, grooming and peri-care, and must bathe at least weekly. These supplies must be available: deodorant, feminine hygiene products, razors and shaving cream, shampoo, soap, toothpaste, toothbrushes and toilet paper. Licensees must help residents get clothing that fits, is clean and suits the season.",
        impact: "medium",
        visual: { old: "🧴 No Supply List", new: "🧴 8 Listed Supplies" },
        timeline: "In effect since Nov 3, 2025",
        cost: "Variable",
        action: "Check that all 8 listed supplies are available to every resident; plan how you'll help residents who can't get supplies or clothing themselves",
        source: "LARA Key Highlight #2",
        guidance: 'hygiene'
      },
      {
        id: 'large-nutrition-standards',
        icon: ClipboardList,
        title: "Updated Nutrition Standards",
        oldRule: "R 400.15313 (legacy)",
        oldRuleUrl: "/large_group_home_rules.pdf",
        newRule: "R 400.663",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Weekly menus + posting required; menus kept 1 calendar year; older nutrition references; physician-only special diet prescribing",
        newText: "DGA 2020–2025 standard adopted; weekly menus + posting + substitution documentation continues; menu records reduced to 90 days; prescribed diets now accepted from appropriately licensed health care professional",
        impact: "medium",
        visual: { old: "📋 RDA + 1-Year Records + Physician-Only", new: "📋 DGA 2020-2025 + 90-Day Records" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Align menus to DGA 2020–2025; reduce menu retention to 90 days; update special diet workflow from physician-only to broader health care professional prescribing",
        source: "LARA Key Highlight #11",
        guidance: 'nutrition'
      },
      {
        id: 'large-food-service',
        icon: Tag,
        title: "Additional Food Service Requirements",
        oldRule: "R 400.15402 (legacy)",
        oldRuleUrl: "/large_group_home_rules.pdf",
        newRule: "R 400.665",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Explicit food safety controls: 40°F/140°F temps, thermometers, equipment sanitation, clean food-prep surfaces required",
        newText: "Earlier temperature and sanitation controls continue. Food removed from its original packaging must be labeled with the opened or prepared date and a discard date. Perishable food must be discarded within 7 days, counting the opening or preparation day as day 1. If a resident has a known allergy, the label must say the food contains that allergen. Utensils and equipment must be air dried after each use.",
        impact: "medium",
        visual: { old: "🌡️ Temps + Sanitation", new: "🏷️ Label + Date + Allergen" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0 (labels)",
        action: "Implement labeling/discard dating for repackaged perishables + allergen indication; confirm thermometers installed",
        source: "LARA Key Highlight #11",
        guidance: 'foodService'
      },
      {
        id: 'large-fire-assessment',
        icon: Shield,
        title: "Evacuation Assessments (Specialized Programs)",
        oldRule: "Not in the large group home rules",
        oldRuleUrl: "/large_group_home_rules.pdf",
        newRule: "R 400.715(3)-(4)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "The large group home rules required an evacuation plan but no scored evacuation assessment; specialized programs were certified under separate rules",
        newText: "For facilities with special certification, residents' ability to evacuate must be assessed using NFPA 101A (2022), chapter 7: within 30 days after each new admission and at least annually. Send a copy to the responsible agency and keep one for 2 years. A facility rated \"impractical\" has 6 months to improve its score or meet stricter building standards.",
        impact: "medium",
        visual: { old: "📋 General Plan", new: "📋 Scored Assessments" },
        timeline: "Within 30 days of each admission; yearly",
        cost: "$0",
        action: "If you hold special certification, assess evacuation capability after every admission and at least once a year; send copies to responsible agencies",
        source: "R 400.715(3)-(4); October 2026 manual, p. 116-117",
        guidance: 'evacuationAssessment'
      },
      // BENEFICIAL
      {
        id: 'large-tb-eliminated',
        icon: Stethoscope,
        title: "TB Testing No Longer Mandatory",
        oldRule: "R 400.15205(4)-(5)",
        oldRuleUrl: "/large_group_home_rules.pdf",
        newRule: "R 400.631(5)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Licensee, administrator, staff and household members had to be tested for tuberculosis, with results verified every 3 years",
        newText: "Instead of required TB tests, licensees must document a baseline screening for communicable diseases and any records of illness on hiring. Staff may have direct contact with residents or food only when noninfectious or with proper precautions.",
        impact: "beneficial",
        visual: { old: "💉 TB Test Every 3 Years", new: "📋 Baseline Screening" },
        timeline: "On hiring",
        cost: "Cost savings",
        action: "Do and document a baseline screening for each new hire; follow health care professional or local health department guidance if a communicable disease is identified",
        source: "LARA Key Highlight #6",
        guidance: 'healthScreening'
      },
      {
        id: 'large-teen-staff',
        icon: UserPlus,
        title: "Can Now Hire 16-17 Year Olds",
        oldRule: "Staff must be 18+",
        oldRuleUrl: "/large_group_home_rules.pdf",
        newRule: "R 400.629(2)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "All direct care staff must be 18 years or older",
        newText: "16- and 17-year-olds may be direct care staff and count toward the ratio if: a fully trained direct care staff member who is at least 18 directly supervises them on site; they don't transport residents or give medication; they meet all training requirements for their duties; and a parent consents to the background check.",
        impact: "beneficial",
        visual: { old: "👤 18+ Only", new: "👥 16+ with Conditions" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "If hiring 16- or 17-year-olds: get parental consent, schedule a fully trained adult on site, complete training, and keep them off medication and transport",
        source: "LARA Key Highlight #4",
        guidance: 'minorStaff'
      },
      {
        id: 'large-furniture',
        icon: Bed,
        title: "Residents May Use Their Own Furniture",
        oldRule: "Licensee must provide furnishings",
        oldRuleUrl: "/large_group_home_rules.pdf",
        newRule: "R 400.661(3)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Licensee required to provide all bedroom furnishings per rule specifications",
        newText: "The licensee may allow a resident to use their own bedroom furnishings in place of the required bed, mattress, closet space, dresser and chair",
        impact: "beneficial",
        visual: { old: "🛏️ Facility Provides", new: "🛋️ Own Furniture Allowed" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Decide whether you'll allow resident furniture and reflect it in your admission policy; you still provide anything the resident doesn't bring",
        source: "LARA Key Highlight #13",
        guidance: 'furnishings'
      },
      {
        id: 'large-funds',
        icon: DollarSign,
        title: "Resident Funds Increased & Simplified",
        oldRule: "R 400.15315",
        oldRuleUrl: "/large_group_home_rules.pdf",
        newRule: "R 400.637(4)(7)(8)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "No more than $200 in resident funds outside bank accounts; immediate access to at least $20; department form required unless a substitute was approved in writing",
        newText: "No more than $400 per resident held outside bank accounts after charges are paid; immediate access to at least $40; full amount within 5 days of a request. Licensees may use their own form to record funds and transactions.",
        impact: "beneficial",
        visual: { old: "💵 $200/$20 + Mandated Forms", new: "💰 $400/$40 + Custom Forms" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Update resident care agreements; may create custom tracking forms; increase petty cash limits",
        source: "LARA Key Highlight #5",
        guidance: 'residentFunds'
      },
      // NO CHANGE
      {
        id: 'large-ratios',
        icon: Users,
        title: "Staffing Ratio (No Change)",
        oldRule: "R 400.15206",
        oldRuleUrl: "/large_group_home_rules.pdf",
        newRule: "R 400.633(1)(a)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "At least 1 direct care staff to 15 residents during waking hours and 1 to 20 during normal sleeping hours, with enough staff on duty to meet residents' needs",
        newText: "At least 1 direct care staff to 15 residents during waking hours and 1 to 20 during sleeping hours, and always enough staff to meet each resident's assessment plan, health care appraisal and care agreement. The rule doesn't set a number of awake staff.",
        impact: "none",
        visual: { old: "👥 1:15 Day, 1:20 Night", new: "👥 Same Minimum" },
        timeline: "N/A",
        cost: "$0",
        action: "No change to the minimum; review staffing whenever residents' needs change, especially at night",
        source: "R 400.633; October 2026 manual, p. 39-41",
        guidance: 'staffing'
      }
    ],
    congregate: [
      // HIGH IMPACT
      {
        id: 'congregate-training-required',
        icon: GraduationCap,
        title: "AFC New Provider Training Required",
        oldRule: "R 400.2402",
        oldRuleUrl: "/congregate_rules.pdf",
        newRule: "R 400.627(1)-(2)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "No annual training hours or AFC New Provider Training requirement in the congregate rules",
        newText: "Licensees and administrators must complete the department's AFC New Provider Training within 6 months of the initial license or of being hired. Anyone with proof of completing it before does not repeat it. 16 hours of annual training (or 6 college credit hours, or a mix) is also required.",
        impact: "high",
        visual: { old: "📋 No Training", new: "🎓 Mandatory Training" },
        timeline: "6 months from license/hire",
        cost: "$0 (free training)",
        action: "Complete AFC New Provider Training within 6 months; keep proof of completion; plan 16 hours of training each license year",
        source: "LARA Key Highlight #1",
        guidance: 'newProviderTraining'
      },
      {
        id: 'congregate-emergency-prep',
        icon: Bell,
        title: "Emergency Preparedness Plan (All-Hazards)",
        oldRule: "R 400.2461",
        oldRuleUrl: "/congregate_rules.pdf",
        newRule: "R 400.619",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Written procedure for fire or medical emergency, quarterly fire drills (at least 4 a year) and annual plan review",
        newText: "Written plan covering fire, medical, weather, extended utility outage and other emergencies, including where residents will receive care if the facility can't be used, plus a written fire safety plan. Staff are trained on hire and retrained quarterly. The plan is practiced at least once a quarter on each shift (7am-3pm, 3pm-11pm, 11pm-7am). Training and practice records are kept 2 years.",
        impact: "high",
        visual: { old: "📅 4 Drills/Year + Annual Review", new: "📅 All-Hazards, Per Shift, Quarterly" },
        timeline: "Quarterly (every 3 months)",
        cost: "Staff time",
        action: "Write or update the emergency preparedness and fire safety plans; name who does what, who to notify, evacuation routes and each resident's special assistance; post routes with a floor plan; train staff on hire and quarterly; practice each quarter on every shift; keep records 2 years",
        source: "LARA Key Highlight #16 + MDHHS Emergency Planning Toolkit",
        guidance: 'emergencyPreparedness'
      },
      {
        id: 'congregate-discharge',
        icon: FileText,
        title: "Discharge Notice and Emergency Discharge Rules",
        oldRule: "R 400.2403",
        oldRuleUrl: "/congregate_rules.pdf",
        newRule: "R 400.687(4)-(7)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Residents had to be adequately prepared for discharge and the assessment plan updated; no set notice period or emergency discharge procedure",
        newText: "30-day written notice is required before discharge. Earlier discharge is allowed only for documented risks, with written notice at least 24 hours before to the resident, representative, responsible agency and licensing consultant. The notice gives the reason, alternatives tried and destination if known. The resident can't leave until an appropriate setting is found.",
        impact: "high",
        visual: { old: "📄 No Set Notice", new: "📋 30 Days, or 24 Hours for Documented Risk" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Write both discharge procedures into your policy; prepare notice templates; train staff on who must be notified",
        source: "R 400.687; October 2026 manual, p. 104-106",
        guidance: 'discharge'
      },
      // MEDIUM IMPACT
      {
        id: 'congregate-visitation',
        icon: Users,
        title: "Visitation & Overnight Guest Policy",
        oldRule: "No written policy required",
        oldRuleUrl: "/congregate_rules.pdf",
        newRule: "R 400.687(3), R 400.613(3)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Residents had the right to receive visitors at reasonable times, but no written visitation policy was required",
        newText: "Written visitation policy required, including whether overnight visitors are allowed. A roommate must consent to an overnight visitor in a semi-private room. An overnight visitor counts as an occupant, and total occupants can't be more than 6 over the licensed capacity.",
        impact: "medium",
        visual: { old: "👥 No Written Policy", new: "📋 Written Policy + Consent" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Write a visitation policy that covers overnight visitors, roommate consent and the occupant limit",
        source: "LARA Key Highlight #3",
        guidance: 'visitation'
      },
      {
        id: 'congregate-hygiene',
        icon: Shirt,
        title: "Hygiene & Clothing Requirements",
        oldRule: "General provisions",
        oldRuleUrl: "/congregate_rules.pdf",
        newRule: "R 400.677(1)-(3)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Basic hygiene and clothing provisions required",
        newText: "Residents must be offered daily bathing or showering, shaving, oral care, grooming and peri-care, and must bathe at least weekly. These supplies must be available: deodorant, feminine hygiene products, razors and shaving cream, shampoo, soap, toothpaste, toothbrushes and toilet paper. Licensees must help residents get clothing that fits, is clean and suits the season.",
        impact: "medium",
        visual: { old: "🧴 Basic Items", new: "🧴 8 Listed Supplies" },
        timeline: "In effect since Nov 3, 2025",
        cost: "Variable",
        action: "Check that all 8 listed supplies are available to every resident; plan how you'll help residents who can't get supplies or clothing themselves",
        source: "LARA Key Highlight #2",
        guidance: 'hygiene'
      },
      {
        id: 'congregate-nutrition-standards',
        icon: ClipboardList,
        title: "Updated Nutrition Standards",
        oldRule: "R 400.2471, R 400.2474 (legacy)",
        oldRuleUrl: "/congregate_rules.pdf",
        newRule: "R 400.663",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "3 meals/day; ≤15 hours between evening and morning meal; menus 3 days in advance; no explicit 90-day retention; older nutrition references; special diets prescribed by physician only",
        newText: "DGA 2020–2025 standard adopted; meal timing tightened to ≤14 hours; menus now 1 week in advance; substitutions documented; menu records kept 90 days; diets prescribed by appropriately licensed health care professional",
        impact: "medium",
        visual: { old: "🍽️ 15hrs + 3-Day Menus + Physician-Only", new: "📋 DGA + 14hrs + Weekly Menus + 90-Day Records" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Update meal timing to ≤14 hours; shift to weekly (1-week ahead) menu planning + posting + substitution documentation; retain menus 90 days; align to DGA 2020–2025; update special diet workflow from physician-only to any appropriately licensed health care professional",
        source: "LARA Key Highlight #11",
        guidance: 'nutrition'
      },
      {
        id: 'congregate-food-service',
        icon: Tag,
        title: "Additional Food Service Requirements",
        oldRule: "R 400.2472, R 400.2473, R 400.2475 (legacy)",
        oldRuleUrl: "/congregate_rules.pdf",
        newRule: "R 400.665",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Safe storage temps, contamination protection, proper equipment, qualified food-prep staff required at a high level; no explicit label/discard dating",
        newText: "Cold food at 40°F or below and hot food at 140°F or above; thermometers in refrigerators and freezers. Food removed from its original packaging must be labeled with the opened or prepared date and a discard date. Perishable food must be discarded within 7 days, counting the opening or preparation day as day 1. If a resident has a known allergy, the label must say the food contains that allergen. Utensils and equipment must be air dried after each use.",
        impact: "medium",
        visual: { old: "🌡️ General Safety Controls", new: "🏷️ Label + Date + Temp + Allergen" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0 (labels)",
        action: "Implement repackaged perishable labeling + discard dating + allergen indication; ensure thermometers installed; clean + air dry utensils/equipment after each use",
        source: "LARA Key Highlight #11",
        guidance: 'foodService'
      },
      {
        id: 'congregate-ratios',
        icon: Users,
        title: "Minimum Staffing Ratio Set",
        oldRule: "R 400.2407",
        oldRuleUrl: "/congregate_rules.pdf",
        newRule: "R 400.633(1)(a)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Staffing had to be adequate, with no number in the rule; a responsible person had to be on site in each living unit during sleeping hours but could be asleep",
        newText: "At least 1 direct care staff to 15 residents during waking hours and 1 to 20 during sleeping hours, and always enough staff to meet each resident's assessment plan, health care appraisal and care agreement. The rule doesn't set a number of awake staff.",
        impact: "medium",
        visual: { old: "👥 No Set Number", new: "👥 1:15 Day, 1:20 Night" },
        timeline: "In effect since Nov 3, 2025",
        cost: "Variable",
        action: "Check every shift against 1:15 waking and 1:20 sleeping; add staff where residents' needs call for more",
        source: "R 400.633; October 2026 manual, p. 39-41",
        guidance: 'staffing'
      },
      {
        id: 'congregate-rights',
        icon: Scale,
        title: "Resident Rights Expanded",
        oldRule: "R 400.2412, R 400.2414",
        oldRuleUrl: "/congregate_rules.pdf",
        newRule: "R 400.681",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Privacy, dignity, protection from exploitation, and a way to present grievances",
        newText: "A full list of 18 resident rights, including private communication, choice of health care provider, refusing treatment, access to their bedroom, and raising grievances without retaliation. Give residents a copy at admission, plus contact information for filing complaints with the department, adult protective services and the state ombudsman.",
        impact: "medium",
        visual: { old: "📜 Basic Rights", new: "📜 18 Listed Rights" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Give every resident or representative the rights at admission with complaint contact information; train staff on the list",
        source: "R 400.681; October 2026 manual, p. 96-100",
        guidance: 'residentRights'
      },
      // BENEFICIAL
      {
        id: 'congregate-tb-eliminated',
        icon: Stethoscope,
        title: "Baseline Health Screening for New Hires",
        oldRule: "R 400.2406(2)",
        oldRuleUrl: "/congregate_rules.pdf",
        newRule: "R 400.631(5)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Before employment, a physician had to certify that staff who handled food or had contact with residents were free from reportable communicable diseases",
        newText: "Licensees must document a baseline screening for communicable diseases and any records of illness on hiring. LARA confirms that TB testing isn't mandatory. Staff may have direct contact with residents or food only when noninfectious or with proper precautions.",
        impact: "beneficial",
        visual: { old: "🩺 Physician Certification", new: "📋 Baseline Screening" },
        timeline: "On hiring",
        cost: "Cost savings",
        action: "Do and document a baseline screening for each new hire; follow health care professional or local health department guidance if a communicable disease is identified",
        source: "LARA Key Highlight #6",
        guidance: 'healthScreening'
      },
      {
        id: 'congregate-teen-staff',
        icon: UserPlus,
        title: "Can Now Hire 16-17 Year Olds",
        oldRule: "Staff must be 18+",
        oldRuleUrl: "/congregate_rules.pdf",
        newRule: "R 400.629(2)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "All direct care staff must be 18 years or older",
        newText: "16- and 17-year-olds may be direct care staff and count toward the ratio if: a fully trained direct care staff member who is at least 18 directly supervises them on site; they don't transport residents or give medication; they meet all training requirements for their duties; and a parent consents to the background check.",
        impact: "beneficial",
        visual: { old: "👤 18+ Only", new: "👥 16+ with Conditions" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "If hiring 16- or 17-year-olds: get parental consent, schedule a fully trained adult on site, complete training, and keep them off medication and transport",
        source: "LARA Key Highlight #4",
        guidance: 'minorStaff'
      },
      {
        id: 'congregate-furniture',
        icon: Bed,
        title: "Residents May Use Their Own Furniture",
        oldRule: "Licensee must provide furnishings",
        oldRuleUrl: "/congregate_rules.pdf",
        newRule: "R 400.661(3)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Licensee required to provide all bedroom furnishings per rule specifications",
        newText: "The licensee may allow a resident to use their own bedroom furnishings in place of the required bed, mattress, closet space, dresser and chair",
        impact: "beneficial",
        visual: { old: "🛏️ Facility Provides", new: "🛋️ Own Furniture Allowed" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Decide whether you'll allow resident furniture and reflect it in your admission policy; you still provide anything the resident doesn't bring",
        source: "LARA Key Highlight #13",
        guidance: 'furnishings'
      },
      {
        id: 'congregate-funds',
        icon: DollarSign,
        title: "Resident Funds: Higher Immediate Access",
        oldRule: "R 400.2421, R 400.2422, R 400.2457",
        oldRuleUrl: "/congregate_rules.pdf",
        newRule: "R 400.637(4)(7)(8)",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "No more than $400 in money and valuables held per resident; immediate access to at least $5; full amount within 5 days of a request",
        newText: "No more than $400 per resident held outside bank accounts after charges are paid; immediate access to at least $40; full amount within 5 days of a request. Licensees may use their own form to record funds and transactions. For congregate facilities the $400 figure is not an increase.",
        impact: "beneficial",
        visual: { old: "💵 $400/$5", new: "💰 $400/$40" },
        timeline: "In effect since Nov 3, 2025",
        cost: "$0",
        action: "Make sure each resident can get at least $40 immediately; update resident care agreements and tracking forms",
        source: "LARA Key Highlight #5",
        guidance: 'residentFunds'
      },
      // NO CHANGE
      {
        id: 'congregate-incident',
        icon: AlertTriangle,
        title: "Incident Reporting (No Change Since 2023)",
        oldRule: "R 400.2404a",
        oldRuleUrl: "/congregate_rules.pdf",
        newRule: "R 400.693",
        newRuleUrl: "https://www.michigan.gov/lara/-/media/Project/Websites/lara/bchs/Folder1/AFC-Ruleset-Final.pdf",
        oldText: "Since June 2023: report listed incidents to the resident's representative within 48 hours, record them on a department form, and keep records 2 years",
        newText: "Report listed incidents to the resident's representative within 48 hours: unexpected or unnatural death, unexpected and preventable hospital admission, injury from violence or self-harm needing outside help, evacuation or 24-hour service loss from disaster or fire, and elopement. If a missing resident isn't found within 30 minutes of starting a search, call law enforcement. Send LARA a report only if it asks, electronically within 24 hours of the request.",
        impact: "none",
        visual: { old: "📝 48 Hours to Representative", new: "📝 Same 48 Hours" },
        timeline: "Within 48 hours of an incident",
        cost: "$0",
        action: "No new duty; you may now use your own form if it has the same information as the department's. Keep records 2 years.",
        source: "R 400.693; October 2026 manual, p. 110-111",
        guidance: 'incidents'
      }
    ]
  };

  const getImpactColor = (impact: 'high' | 'medium' | 'beneficial' | 'none' | string) => {
    switch(impact) {
      case 'high': return { bg: 'bg-red-50', border: 'border-red-300', text: 'text-red-900', badge: 'bg-red-100', icon: '⚠️' };
      case 'medium': return { bg: 'bg-yellow-50', border: 'border-yellow-300', text: 'text-yellow-900', badge: 'bg-yellow-100', icon: '⚡' };
      case 'beneficial': return { bg: 'bg-green-50', border: 'border-green-300', text: 'text-green-900', badge: 'bg-green-100', icon: '✅' };
      case 'none': return { bg: 'bg-gray-50', border: 'border-gray-300', text: 'text-gray-900', badge: 'bg-gray-100', icon: '○' };
      default: return { bg: 'bg-gray-50', border: 'border-gray-300', text: 'text-gray-900', badge: 'bg-gray-100', icon: '○' };
    }
  };

  const currentType = facilityTypes[selectedFacility];
  const currentChanges = detailedChanges[selectedFacility];

  // Calculate statistics
  const impactCounts = {
    high: currentChanges.filter(c => c.impact === 'high').length,
    medium: currentChanges.filter(c => c.impact === 'medium').length,
    beneficial: currentChanges.filter(c => c.impact === 'beneficial').length,
    none: currentChanges.filter(c => c.impact === 'none').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6 md:space-y-8">
        {/* Header */}
        <header className="text-center space-y-3 md:space-y-4">
          <div className="inline-flex items-center justify-center space-x-3">
            <div className="text-3xl md:text-4xl">🏛️</div>
            <h1 className="text-2xl md:text-5xl md:leading-tight font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Michigan AFC Rules Comparison
            </h1>
          </div>
          <p className="text-base md:text-xl text-gray-600 max-w-5xl mx-auto">
            November 2025 Unified Ruleset &amp; October 2026 Technical Assistance Manual - Interactive Analysis
          </p>
          <SourceDocuments />
        </header>

        <ViewNav current={view} />

        {view === 'manual' && <ManualUpdates onOpen={() => setHasOpenedContent(true)} />}

        {view === 'rules' && (
          <>
            {/* Facility Type Selector */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {(Object.entries(facilityTypes) as [FacilityType, typeof facilityTypes[FacilityType]][]).map(([key, type]) => {
                const isSelected = selectedFacility === key;
                return (
                  <button
                    key={key}
                    onClick={() => {
                      setSelectedFacility(key);
                      setExpandedChange(null);
                    }}
                    className={`p-6 rounded-xl border-2 transition-all ${
                      isSelected
                        ? `${type.borderColor} ${type.bgColor} shadow-lg scale-105`
                        : 'border-gray-200 bg-white hover:shadow-md hover:scale-102'
                    }`}
                  >
                    <div className="text-center space-y-3">
                      <div className="text-4xl">{type.illustration}</div>
                      <div>
                        <div className={`font-bold ${isSelected ? type.textColor : 'text-gray-900'}`}>
                          {type.name}
                        </div>
                        <div className="text-sm text-gray-600">{type.capacity}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Impact Summary */}
            <div className={`${currentType.bgColor} ${currentType.borderColor} border-2 rounded-xl p-6`}>
              <h2 className={`text-2xl font-bold ${currentType.textColor} mb-4 flex items-center gap-2`}>
                <div className="text-3xl">{currentType.illustration}</div>
                {currentType.name} - Change Summary
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-red-600">{impactCounts.high}</div>
                  <div className="text-sm text-gray-600">High Impact</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-yellow-600">{impactCounts.medium}</div>
                  <div className="text-sm text-gray-600">Medium Impact</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-green-600">{impactCounts.beneficial}</div>
                  <div className="text-sm text-gray-600">Beneficial</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-gray-600">{impactCounts.none}</div>
                  <div className="text-sm text-gray-600">No Change</div>
                </div>
              </div>
            </div>

            {/* Change Cards */}
            <div className="space-y-4">
              {currentChanges.map((change) => {
                const colors = getImpactColor(change.impact);
                const Icon = change.icon;
                const isExpanded = expandedChange === change.id;

                return (
                  <div
                    key={change.id}
                    className={`${colors.bg} ${colors.border} border-2 rounded-xl overflow-hidden transition-all ${
                      isExpanded ? 'shadow-xl' : 'shadow-md hover:shadow-lg'
                    }`}
                  >
                    {/* Card Header - Always Visible */}
                    <button
                      onClick={() => {
                        setExpandedChange(isExpanded ? null : change.id);
                        setHasOpenedContent(true);
                      }}
                      className="w-full p-6 text-left transition-colors hover:bg-white/50"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4 flex-1">
                          <div className={`${colors.badge} p-3 rounded-lg`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-3 flex-wrap">
                              <h3 className={`text-xl font-bold ${colors.text}`}>{change.title}</h3>
                              <span className={`${colors.badge} px-3 py-1 rounded-full text-sm font-semibold`}>
                                {colors.icon} {change.impact.toUpperCase()}
                              </span>
                              {change.source && change.source.includes('LARA') && (
                                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                                  🎯 LARA Official
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-4 text-sm">
                              <div className="flex items-center gap-2 text-gray-700">
                                <Clock className="w-4 h-4" />
                                <span>{change.timeline}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-700">
                                <DollarSign className="w-4 h-4" />
                                <span>{change.cost}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={`${colors.badge} p-2 rounded-lg`}>
                          {isExpanded ? '▲' : '▼'}
                        </div>
                      </div>
                    </button>

                    {/* Expanded Content */}
                    {isExpanded && (
                      <div className="px-6 pb-6 space-y-6 border-t-2 border-current pt-6">
                        {/* Old vs New Comparison */}
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="bg-white rounded-lg p-4 border-2 border-gray-300">
                            <div className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                              <Minus className="w-4 h-4" />
                              OLD RULE: {change.oldRule}
                            </div>
                            <p className="text-gray-600">{change.oldText}</p>
                            <a
                              href={change.oldRuleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-800 text-sm mt-2 inline-flex items-center gap-1"
                            >
                              View PDF <ArrowRight className="w-3 h-3" />
                            </a>
                          </div>
                          <div className={`bg-white rounded-lg p-4 border-2 ${colors.border}`}>
                            <div className={`font-semibold ${colors.text} mb-2 flex items-center gap-2`}>
                              <TrendingUp className="w-4 h-4" />
                              NEW RULE: {change.newRule}
                            </div>
                            <p className="text-gray-700">{change.newText}</p>
                            <a
                              href={change.newRuleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-800 text-sm mt-2 inline-flex items-center gap-1"
                            >
                              View PDF <ArrowRight className="w-3 h-3" />
                            </a>
                          </div>
                        </div>

                        {/* Visual Comparison */}
                        <div className="bg-white rounded-lg p-4">
                          <div className="font-semibold text-gray-700 mb-3">Quick Visual</div>
                          <div className="flex items-center justify-center gap-3 md:gap-6">
                            <div className="text-center">
                              <div className="text-lg md:text-3xl mb-2">{change.visual.old}</div>
                              <div className="text-sm text-gray-600">Before</div>
                            </div>
                            <ArrowRight className="w-6 h-6 md:w-8 md:h-8 flex-shrink-0 text-gray-400" />
                            <div className="text-center">
                              <div className="text-lg md:text-3xl mb-2">{change.visual.new}</div>
                              <div className="text-sm text-gray-700 font-semibold">After</div>
                            </div>
                          </div>
                        </div>

                        {change.guidance && <ManualGuidance topic={change.guidance} />}

                        {/* Action Required */}
                        <div className={`${colors.badge} rounded-lg p-4`}>
                          <div className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                            <CheckCircle className="w-5 h-5" />
                            ACTION REQUIRED
                          </div>
                          <p className="text-gray-700">{change.action}</p>
                        </div>

                        {/* Source Attribution */}
                        {change.source && (
                          <div className="text-xs text-gray-600 italic">
                            Source: {change.source}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </>
        )}

        {hasOpenedContent && <SatisfactionQuestion view={view} facility={selectedFacility} />}

        {/* Important Notes */}
        <div className="bg-gradient-to-r from-amber-50 to-amber-100 border-2 border-amber-300 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-8 h-8 text-amber-600 flex-shrink-0 mt-1" />
            <div className="space-y-3">
              <h3 className="font-bold text-amber-900 mb-2">Important Notes:</h3>
              <ul className="space-y-2 text-sm text-amber-800 list-disc list-inside">
                <li>Cards were checked against the <a href={RULESET_URL} target="_blank" rel="noopener noreferrer" className="text-amber-900 font-semibold hover:text-amber-700 underline">AFC ruleset effective November 3, 2025</a>, the previous rules, and <a href={MANUAL_URL} target="_blank" rel="noopener noreferrer" className="text-amber-900 font-semibold hover:text-amber-700 underline">LARA's Technical Assistance Manual, revised {MANUAL_EDITION}</a></li>
                <li>AI was used to compare the rules and draft these summaries. Read the linked rule before you act on one.</li>
                <li>Cost figures are estimates and do not come from LARA</li>
                <li>Always consult LARA directly for official guidance and clarifications</li>
                <li>Facilities licensed before specific dates may have grandfathered provisions</li>
                <li>Implementation timelines may vary - contact your LARA consultant</li>
                <li>Click any card to see what changed and where it comes from</li>
                <li>This knowledge resource sponsored by <a href="https://jirehdigitalsolutions.com/" target="_blank" rel="noopener noreferrer" className="text-amber-900 font-semibold hover:text-amber-700 underline">Jireh Digital Solutions</a></li>
              </ul>
              <p className="text-xs text-amber-600 text-right mt-2">v1.3.0</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AFCRulesInfographic;
