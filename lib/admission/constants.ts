import type {
  PlatformPreference,
  TrainingPreference,
  TrainingPreferenceOption,
} from "./types";

/** Options shown on the admission form (legacy home-onsite is not offered). */
export const TRAINING_PREFERENCE_OPTIONS: TrainingPreferenceOption[] = [
  {
    value: "live-online",
    label: "1-to-1 live online (Google Meet or Zoom)",
  },
  {
    value: "group-online",
    label: "Small group live online (lower fee per person)",
  },
  {
    value: "office-team",
    label: "Team / organisation training (online or at your office)",
  },
  {
    value: "in-center",
    label: "Campus learning in Gulshan-e-Iqbal (on request)",
  },
];

/** Labels for every stored value, including legacy records. */
export const TRAINING_PREFERENCE_LABELS: Record<TrainingPreference, string> = {
  "live-online": "1-to-1 live online",
  "group-online": "Small group live online",
  "office-team": "Team / organisation training",
  "in-center": "Campus learning (Gulshan-e-Iqbal, on request)",
  "home-onsite": "Home / on-site (legacy option)",
};

export const PLATFORM_PREFERENCE_OPTIONS: {
  value: PlatformPreference;
  label: string;
}[] = [
  { value: "google-meet", label: "Google Meet (recommended)" },
  { value: "zoom", label: "Zoom" },
  { value: "other", label: "Other — I'll explain in the message" },
  { value: "not-sure", label: "Not sure yet" },
];

export const PLATFORM_PREFERENCE_LABELS: Record<PlatformPreference, string> = {
  "google-meet": "Google Meet",
  zoom: "Zoom",
  other: "Other",
  "not-sure": "Not sure",
};

/** Formats where an online platform choice applies. */
export function usesOnlinePlatform(value?: TrainingPreference): boolean {
  return (
    value === "live-online" ||
    value === "group-online" ||
    value === "office-team"
  );
}

export function trainingPreferenceLabel(value: TrainingPreference): string {
  return TRAINING_PREFERENCE_LABELS[value] ?? value;
}

/** Full staff-facing description: format, platform and group size. */
export function describeTrainingPreference(lead: {
  trainingPreference: TrainingPreference;
  platformPreference?: PlatformPreference;
  groupSize?: number;
  wantsCounselling?: boolean;
}): string {
  const parts = [trainingPreferenceLabel(lead.trainingPreference)];
  if (lead.groupSize) parts.push(`group of ${lead.groupSize}`);
  if (lead.platformPreference) {
    parts.push(`platform: ${PLATFORM_PREFERENCE_LABELS[lead.platformPreference]}`);
  }
  if (lead.wantsCounselling) parts.push("wants free counselling first");
  return parts.join(" · ");
}

/** Maps a ?training= query value to a form option, if valid. */
export function parseTrainingParam(
  value?: string
): TrainingPreference | undefined {
  return TRAINING_PREFERENCE_OPTIONS.find((option) => option.value === value)
    ?.value;
}

export const ADMISSION_NEXT_STEPS = [
  {
    step: "1",
    title: "Free counselling: we contact you to confirm the right course and format.",
    detail:
      "On WhatsApp, phone or email we discuss your goals, the course, the format (1-to-1, small group, team or campus), platform and schedule — before any payment request.",
  },
  {
    step: "2",
    title: "Fee and payment instructions are confirmed by staff.",
    detail:
      "You receive a dated written offer with amount, course details, and policy version 2026-11-29 before any payment request. Public payment pages stay informational until then.",
  },
  {
    step: "3",
    title: "Accept the offer, pay using the confirmed channel, then share proof.",
    detail:
      "Read Terms and Payment & Cancellation before paying. A screenshot helps review; proof upload is not verification or enrollment.",
  },
  {
    step: "4",
    title: "After verification, receive enrollment and Academy access.",
    detail:
      "Academy accounts stay invite-only. Login access is issued after approval and enrollment.",
  },
] as const;

export const ADMISSION_PAGE_COPY = {
  heroHeading: "Start Your Learning Journey",
  heroDescription:
    "Apply free, without an invitation — applying is not a purchase. Tell us what you want to learn and how — 1-to-1, small group, team training or campus on request. We call or message you for free counselling, agree the plan with you, and confirm the final fee in writing before you pay.",
  noInviteNote:
    "Apply without an invitation. Academy access is issued after admission approval and enrollment.",
  paymentConfirmNote:
    "Pay only after our team confirms your fee and payment instructions. Then share a screenshot for review — proof is not automatic verification.",
  academyAccessNote:
    "Pakish Academy (academy.pakish.org) uses invite-only registration. Approved and enrolled learners receive login access from our academic team.",
  policyRequestNote:
    "Before you pay, read the Terms of Training and Payment & Cancellation Policy (version 2026-11-29). Course fees are not refunded for a change of mind after payment; statutory remedies still apply if Pakish does not provide the agreed training.",
} as const;

export function getAdmissionPath(courseSlug?: string): string {
  if (!courseSlug) return "/admission";
  return `/admission?course=${encodeURIComponent(courseSlug)}`;
}
