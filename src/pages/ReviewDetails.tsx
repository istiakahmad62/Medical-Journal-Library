import { useParams } from "react-router-dom";
import { ReviewDetailsContent } from "../components/pages/reviewDetails/content/ReviewDetailsContent";
import { ReviewDetailsHeader } from "../components/pages/reviewDetails/header/ReviewDetailsHeader";
import { Separator } from "../components/ui/separator";
import { PATH_KEYS } from "../constants/path";
import { useFetchReviewDetails } from "../hooks/useFetchDetails";

const ReviewDetails = () => {
  const params = useParams();
  const reviewId = params[PATH_KEYS.REVIEW_ID];

  const { data: review } = useFetchReviewDetails(reviewId!);

  return (
    <>
      <div className="mt-5 md:mt-10 mx-1 md:mx-6">
        <ReviewDetailsHeader />
      </div>
      <Separator className="my-2 md:my-4" />
      <div className="mx-4 md:mx-10 grid gap-3 md:gap-6">
        <ReviewDetailsContent review={review} />
      </div>
    </>
  );
};

export default ReviewDetails;
