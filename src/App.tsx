import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { ErrorBoundary } from "./components/errorBoundary/ErrorBoundary";
import { Spinner } from "./components/ui/spinner";
import { PATHS } from "./constants/path";

const HomeLazy = lazy(() => import("./pages/home"));
const ReviewDetailsLazy = lazy(() => import("./pages/ReviewDetails"));

function App() {
  return (
    <Routes>
      <Route
        path={PATHS.HOME}
        element={
          <Suspense fallback={<Spinner className="size-8" />}>
            <HomeLazy />
          </Suspense>
        }
      />
      <Route
        path={PATHS.REVIEW_DETAILS}
        element={
          <ErrorBoundary>
            <Suspense fallback={<Spinner className="size-8" />}>
              <ReviewDetailsLazy />
            </Suspense>
          </ErrorBoundary>
        }
      />
    </Routes>
  );
}

export default App;
