import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

const Home = lazy(() => import("./pages/Home"));
import { Details } from "./components/Details/Details";

function App() {
  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center">
          <h1 className="text-2xl font-bold">Loading...</h1>
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details" element={<Details />} />
      </Routes>
    </Suspense>
  );
}

export default App;