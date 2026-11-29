export const CONTACT_SUBJECTS = {
  counselling: "Free Counselling — Help Me Choose a Course",
  enrollment: "Course Enrollment / Fee Information",
  womensEmpowermentFeeSupport: "Women's Empowerment / Fee Support",
  teamTraining: "Team / Organisation Training",
  campusVisit: "Campus Learning or Visit - Gulshan-e-Iqbal, Karachi",
  womensEmpowermentGathering: "Women's Empowerment Gathering",
  lodhranFuturePlan: "Lodhran Future Campus — Register Interest",
} as const;

/** Validated contact-form subject presets from query parameters. */
export const CONTACT_SUBJECT_QUERY_MAP: Record<string, string> = {
  gathering: CONTACT_SUBJECTS.womensEmpowermentGathering,
  "womens-empowerment-gathering": CONTACT_SUBJECTS.womensEmpowermentGathering,
  enrollment: CONTACT_SUBJECTS.enrollment,
  counselling: CONTACT_SUBJECTS.counselling,
  "fee-support": CONTACT_SUBJECTS.womensEmpowermentFeeSupport,
  campus: CONTACT_SUBJECTS.campusVisit,
  team: CONTACT_SUBJECTS.teamTraining,
  "lodhran-future-plan": CONTACT_SUBJECTS.lodhranFuturePlan,
};

export function resolveContactSubjectFromQuery(
  subjectKey: string | undefined
): string | undefined {
  if (!subjectKey) return undefined;
  return CONTACT_SUBJECT_QUERY_MAP[subjectKey];
}

export const GATHERING_INTEREST_CONTACT_PATH =
  "/?subject=gathering#contact";
