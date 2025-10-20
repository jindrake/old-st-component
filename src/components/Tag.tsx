import * as React from 'react';
import { ETagType, TTagValue } from '../types/Tag';
import { TAG_COLORS } from '../constants/tag-colors';

export interface ITagProps {
  type: ETagType;
  value: TTagValue;
}

export default function Tag (props: ITagProps) {
  return (
    <div className="py-[4px] px-[8px] rounded-[4px]" style={{ backgroundColor: TAG_COLORS[props.type] }}>
      <span className="font-semibold">{props.type}:</span> {props.value}
    </div>
  );
}
