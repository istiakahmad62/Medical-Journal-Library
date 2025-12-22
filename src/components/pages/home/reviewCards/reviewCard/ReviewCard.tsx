import React from "react";
import { ReviewCardProps } from "./ReviewCard.type";
import dayjs from "dayjs";
import { Link } from "react-router-dom";
import { PATH_KEYS } from "../../../../../constants/path";

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <Link
      to={`${PATH_KEYS.ARTICLES}/${review?.id}`}
      className="flex flex-col gap-1 sm:gap-2 border-l-2 border-l-[#3B5998] px-2 sm:px-4"
    >
      <span className="text-[#3B5998] text-base sm:text-lg font-semibold">
        {review?.title}
      </span>
      <span className="text-xs sm:text-sm">{review?.author}</span>
      <span className="text-[#962d91] text-xs sm:text-sm">
        {dayjs(review?.date).format("D MMMM YYYY")}
      </span>
    </Link>
  );
};
