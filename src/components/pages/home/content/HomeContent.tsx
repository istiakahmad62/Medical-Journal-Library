import React, { useEffect, useRef } from "react";
import { useFetchAll } from "../../../../hooks/useFetchAll";
import { Spinner } from "../../../ui/spinner";
import { ReviewCards } from "../reviewCards/ReviewCards";
import { SelectedInfo } from "../selectedInfo/SelectedInfo";
import { HomeContentProps } from "./HomeContent.type";

export const HomeContent: React.FC<HomeContentProps> = ({
  searchParams,
  onSelectTopic,
}) => {
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const {
    data: reviews,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useFetchAll(searchParams.get("topic") ?? "");

  useEffect(() => {
    if (searchParams?.has("topic")) return;

    if (!hasNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          fetchNextPage();
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 1.0,
      }
    );

    const el = loadMoreRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [fetchNextPage, hasNextPage, searchParams]);

  return (
    <>
      <div className="lg:h-14 mt-6">
        {searchParams.get("topic") && (
          <SelectedInfo
            topic={searchParams.get("topic") ?? ""}
            totalReviews={reviews?.pages?.flat()?.length}
            onSelectTopic={onSelectTopic}
          />
        )}
      </div>
      <ReviewCards reviews={reviews} />

      <div ref={loadMoreRef} className="h-10 flex items-center justify-center">
        {isFetchingNextPage && <Spinner className="size-8" />}
        {!hasNextPage && <span>No more data</span>}
      </div>
    </>
  );
};
