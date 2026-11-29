/**
 * Admission / enrollment types — CMS & future portal ready.
 */

import type { CourseSlug } from "@/lib/courses/types";
import type { LeadPaymentStatus, LeadStatus } from "./lead";

/**
 * Delivery format chosen on the admission form.
 * - live-online: 1-to-1 live online
 * - group-online: small group live online
 * - office-team: team / organisation training (online or at their premises)
 * - in-center: campus learning on request (Gulshan-e-Iqbal)
 * - home-onsite: legacy only — no longer offered on the form
 */
export type TrainingPreference =
  | "live-online"
  | "group-online"
  | "in-center"
  | "office-team"
  | "home-onsite";

export type PlatformPreference = "google-meet" | "zoom" | "other" | "not-sure";

/** @deprecated Prefer LeadStatus from ./lead */
export type AdmissionRequestStatus =
  | "submitted"
  | "contacted"
  | "awaiting_payment"
  | "payment_received"
  | "confirmed"
  | "enrolled";

/** @deprecated Prefer LeadPaymentStatus from ./lead */
export type PaymentStatus =
  | "not_started"
  | "pending_verification"
  | "verified"
  | "failed";

/** Client-facing success payload after API create */
export interface AdmissionRequestPayload {
  clientRequestId: string;
  fullName: string;
  whatsapp: string;
  email?: string;
  courseSlug: CourseSlug;
  courseTitle: string;
  trainingPreference: TrainingPreference;
  platformPreference?: PlatformPreference;
  groupSize?: number;
  wantsCounselling?: boolean;
  message?: string;
  submittedAt: string;
  source: "web-admission-form";
  leadStatus: LeadStatus;
  paymentStatus: LeadPaymentStatus;
  integrations: {
    studentAccountId?: string;
    enrollmentId?: string;
    lmsCourseId?: string;
    aiTutorId?: string;
  };
}

export interface TrainingPreferenceOption {
  value: TrainingPreference;
  label: string;
}
