export enum ETagType {
  clinical_trial = "Clinical Trial",
  disease = "Disease",
  intervention = "Intervention",
  outcome = "Outcome",
  treatment = "Treatment",
}

export type TTagValue = "Yes" | "Unsure" | "No";

export type TTag = {
  type: ETagType;
  value: TTagValue;
};
