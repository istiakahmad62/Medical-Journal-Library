import { useSuspenseInfiniteQuery } from "@tanstack/react-query";

const fetchAllReview = async ({
  pageParam,
  topic,
}: {
  pageParam?: number;
  topic?: string;
}) => {
  try {
    const query = new URLSearchParams({
      ...(topic ? { topic } : { _page: `${pageParam}`, _limit: "10" }),
    });

    const response = await fetch(
      `http://localhost:3001/reviews?${query?.toString()}`
    );

    if (!response.ok) {
      throw new Error(response?.statusText);
    }

    return response?.json();
  } catch (err) {
    console.error(err);
  }
};

export const useFetchAll = (topic?: string) => {
  return useSuspenseInfiniteQuery({
    queryKey: ["reviews", topic],
    queryFn: ({ pageParam }) => fetchAllReview({ pageParam, topic }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage?.length < 10) return;

      return allPages?.length + 1;
    },
  });
};
