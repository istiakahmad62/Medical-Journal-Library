import React from "react";
import { ReviewCardsProps } from "./ReviewCards.type";
import { ReviewCard } from "./reviewCard/ReviewCard";

export const ReviewCards: React.FC<ReviewCardsProps> = ({ reviews }) => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:gap-12">
      {reviews?.pages.map((page, pageIndex) => (
        <React.Fragment key={pageIndex}>
          {page?.map((review) => (
            <ReviewCard key={review?.id} review={review} />
          ))}
        </React.Fragment>
      ))}
    </div>
  );
};
