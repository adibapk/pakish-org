export type {
  AdmissionRequestPayload,
  AdmissionRequestStatus,
  PaymentStatus,
  PlatformPreference,
  TrainingPreference,
  TrainingPreferenceOption,
} from "./types";

export type {
  AdmissionLead,
  CreateAdmissionLeadInput,
  LeadPaymentStatus,
  LeadStatus,
  PaymentProof,
  PublicAdmissionLeadResponse,
  SubmitPaymentProofInput,
} from "./lead";

export {
  ADMISSION_NEXT_STEPS,
  ADMISSION_PAGE_COPY,
  PLATFORM_PREFERENCE_OPTIONS,
  TRAINING_PREFERENCE_LABELS,
  TRAINING_PREFERENCE_OPTIONS,
  describeTrainingPreference,
  getAdmissionPath,
  parseTrainingParam,
  trainingPreferenceLabel,
  usesOnlinePlatform,
} from "./constants";

export {
  buildAdmissionMailto,
  buildAdmissionWhatsAppMessage,
  buildAdmissionWhatsAppUrl,
  buildCourseInfoWhatsAppMessage,
  buildCourseInfoWhatsAppUrl,
} from "./whatsapp";
