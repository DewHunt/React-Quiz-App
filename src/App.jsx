import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import LeaderBoard from "./pages/LeaderBoard";
import Quiz from "./pages/Quiz";

const LazyResult = lazy(() => import("./pages/Result"));

function App() {
  return (
    <>
      <BrowserRouter>
        <Suspense fallback={<h2 className="text-center mt-5">Loading...</h2>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/result" element={<LazyResult />} />
            <Route path="/leader-board" element={<LeaderBoard />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  );
}

export default App;
