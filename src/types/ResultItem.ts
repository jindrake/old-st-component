import { TTag } from "./Tag";

export interface IResultItem {
  pmid: string;
  isAiExcluded?: boolean;
  description?: string;
  summary?: string;
  abstractScreening?: TTag[];
  fullTextReview?: TTag[];
}
