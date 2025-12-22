import { InfiniteData } from "@tanstack/react-query";
import { ReviewType } from "../../../../types/review";

export interface ReviewCardsProps {
  reviews: InfiniteData<ReviewType[]>;
}
