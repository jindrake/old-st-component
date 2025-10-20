import { ETagType } from "../types/Tag";

export const TAG_COLORS: { [key: string]: string } = {
  [ETagType.clinical_trial]: "#EDF1F7",
  [ETagType.disease]: "#FAFCEA",
  [ETagType.intervention]: "#ECFCFB",
  [ETagType.outcome]: "#F5F0FF",
  [ETagType.treatment]: "#FAEEF2",
};
