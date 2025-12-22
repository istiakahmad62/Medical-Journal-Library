import { Suspense } from "react";
import { useSearchParams } from "react-router-dom";
import { ErrorBoundary } from "../components/errorBoundary/ErrorBoundary";
import { HomeContent } from "../components/pages/home/content/HomeContent";
import { SearchBar } from "../components/searchBar/searchBar";
import { Spinner } from "../components/ui/spinner";

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const onSelectTopic = (topic: string) => {
    const current = searchParams.get("topic");
    if (current === topic) return;

    const next = new URLSearchParams(searchParams);
    if (topic) {
      next.set("topic", topic);
    } else {
      next.delete("topic");
    }

    setSearchParams(next);
  };

  return (
    <div className="my-10 mx-4 md:mx-12 lg:mx-24">
      <div className="mb-4 lg:mb-2">
        <span className="text-xl md:text-3xl lg:text-4xl font-bold text-[#962d91]">
          Medical Journal Library
        </span>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:gap-10 justify-center items-center">
        <SearchBar onSelectTopic={onSelectTopic} />

        <ErrorBoundary>
          <Suspense fallback={<Spinner className="size-8" />}>
            <HomeContent
              searchParams={searchParams}
              onSelectTopic={onSelectTopic}
            />
          </Suspense>
        </ErrorBoundary>
      </div>
    </div>
  );
};

export default Home;
