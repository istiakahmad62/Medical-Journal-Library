import { X } from "lucide-react";
import React from "react";
import { Badge } from "../../../ui/badge";
import type { SelectedInfoProps } from "./SelectedInfo.type";

export const SelectedInfo: React.FC<SelectedInfoProps> = ({
  topic,
  totalReviews,
  onSelectTopic,
}) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-1 text-xs sm:text-sm">
        <span className="font-bold">Topics:</span>
        <Badge className="bg-[#962d91] text-white text-xs">
          {topic}{" "}
          <div className="cursor-pointer" onClick={() => onSelectTopic("")}>
            <X width={16} height={16} />
          </div>
        </Badge>
      </div>

      <div className="text-sm sm:text-base">
        <span className="font-bold">{totalReviews}</span> Reviews matching{" "}
        <span className="font-bold">{topic}</span>
      </div>
    </div>
  );
};
