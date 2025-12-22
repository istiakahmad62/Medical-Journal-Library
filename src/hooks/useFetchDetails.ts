import { useSuspenseQuery } from "@tanstack/react-query";

const fetchReview = async (id: string) => {
  try {
    const response = await fetch(`http://localhost:3001/reviews/${id}`);

    if (!response?.ok) {
      throw new Error(response?.statusText);
    }

    const data = await response?.json();

    return data;
  } catch (err) {
    console.error(err);
  }
};

export const useFetchReviewDetails = (id: string) => {
  return useSuspenseQuery({
    queryKey: ["review", id],
    queryFn: () => fetchReview(id),
  });
};
