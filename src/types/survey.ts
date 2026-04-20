export type RelationshipWithGolf =
  | "Gioco già a golf"
  | "Voglio iniziare ma non ho ancora iniziato"
  | "Non mi interessa / curiosità generica"
  | "";

export interface SurveyAnswers {
  ageRange: string;
  profession: string;
  relationshipWithGolf: RelationshipWithGolf;
  playFrequency: string;
  currentPlayerPainPoints: string[];
  currentPlayerDesiredFeatures: string[];
  beginnerBarriers: string[];
  beginnerFirstStepNeeds: string[];
  finalOpenAnswer: string;
}

export interface SurveyMetaFields {
  source: string;
  medium: string;
  campaign: string;
  content: string;
  term: string;
  landingPage: string;
  userAgent: string;
}

export interface SurveySubmissionRequest extends SurveyAnswers, SurveyMetaFields {}

export interface SurveySheetRow {
  submittedAt: string;
  ageRange: string;
  profession: string;
  relationshipWithGolf: string;
  playFrequency: string;
  currentPlayerPainPoints: string;
  currentPlayerDesiredFeatures: string;
  beginnerBarriers: string;
  beginnerFirstStepNeeds: string;
  finalOpenAnswer: string;
  source: string;
  medium: string;
  campaign: string;
  content: string;
  term: string;
  landingPage: string;
  userAgent: string;
}

export type SurveyStepId = keyof SurveyAnswers;

export type StepType = "radio" | "checkbox" | "textarea";

export interface SurveyStepConfig {
  id: SurveyStepId;
  label: string;
  type: StepType;
  required: boolean;
  options?: string[];
  helperText?: string;
  maxSelections?: number;
  placeholder?: string;
}
