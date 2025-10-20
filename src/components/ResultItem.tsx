import React from "react";
import { IResultItem } from "../types/ResultItem";
import Tag from "./Tag";
import XIcon from "../icons/XIcon";

const ResultItem: React.FC<IResultItem> = (props) => {
  return (
    <div className="card text-left leading-[24px]">
      <div className="flex">
        <div className="max-w-[738px] w-full">
          <div className="text-[#7E86A7] text-sm font-semibold tracking-[0.25px]">PMID: {props.pmid}</div>
          <div className="mt-[4px] text-[#53606D] text-[16px] tracking-[0.15px]">{props.description}</div>
        </div>
        <div className="ml-auto">
          {props.isAiExcluded && (
            <div className="text-[#9F1E2F] rounded-[24px] py-[4px] px-[12px] bg-[#F5E9EA] flex gap-[8px] tracking-[0.25px]">
              <div className="grid place-content-center">
                <XIcon />
              </div>
              AI Excluded
              </div>
          )}
        </div>
      </div>
      {props.summary && (
        <div className="text-[#53606D] leading-[24px] mt-[16px] text-[14px] tracking-[0.25px]"><span className="font-semibold">Summary:</span> {props.summary}</div>
      )}
      {props.abstractScreening && props.abstractScreening.length > 0 && (
        <div className="flex mt-[24px] text-[14px] gap-[24px] tracking-[0.25px]">
          <div className="my-auto">Abstract Screening</div>
          <div className="flex gap-[8px]">
            {props.abstractScreening?.map((tag) => (
              <Tag key={"abstract-" + tag.type} {...tag} />
            ))}
          </div>
        </div>
      )}
      {props.fullTextReview && props.fullTextReview.length > 0 && (
        <div className="flex mt-[16px] text-[14px] gap-[24px] tracking-[0.25px]">
          <div className="my-auto">
            Full Text Review
          </div>
          <div className="flex gap-[8px]">
            {props.fullTextReview?.map((tag) => (
              <Tag key={"fulltext-" + tag.type} {...tag} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultItem;
