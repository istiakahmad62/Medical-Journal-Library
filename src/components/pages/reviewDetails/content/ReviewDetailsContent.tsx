import dayjs from "dayjs";
import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../ui/button";
import { Separator } from "../../../ui/separator";
import { ReviewDetailsContentProps } from "./ReviewDetailsContent.type";

export const ReviewDetailsContent: React.FC<ReviewDetailsContentProps> = ({
  review,
}) => {
  const navigate = useNavigate();

  const navigateToOriginal = () => {
    navigate(review?.url);
  };

  return (
    <>
      <span className="md:text-2xl font-semibold">{review?.title}</span>

      <Separator />

      <div className="flex flex-col gap-3">
        <span className="text-sm md:text-base font-semibold">
          Topic : {review?.topic}
        </span>
        <span className="text-sm md:text-base font-semibold">
          Authors : {review?.author}
        </span>
        <span className="text-sm md:text-base font-semibold">
          Published Date :{" "}
          <span className="text-[#962d91] ">
            {dayjs(review?.date).format("D MMM, YYYY")}
          </span>
        </span>
      </div>

      <Separator />

      <div>
        <span className="md:text-lg font-semibold">Source</span>
        <Separator className="my-1.5" />
      </div>

      <div className="flex flex-col gap-4">
        <span className="text-sm md:text-base">
          The review is published in the{" "}
          <span className="font-semibold">Medical Journal Library</span>
        </span>
        <Button
          className="px-4 py-2 max-w-52 bg-[#962d91] hover:bg-[#7f257a] text-white text-xs md:text-base cursor-pointer"
          onClick={navigateToOriginal}
        >
          View Original Library
        </Button>
      </div>

      <Separator />
    </>
  );
};
