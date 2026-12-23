import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import ShowcasePage from "./pages/ShowcasePage";

// The map page is downloaded only when someone opens it: the showcase (the
// first page a visitor sees) doesn't load Leaflet or the search index.
const MapPage = lazy(() => import("./pages/MapPage"));

const router = createBrowserRouter([
  { path: "/", element: <ShowcasePage /> },
  {
    path: "/schools-suburbs",
    element: (
      // Shown while the map page's code downloads (a moment)
      <Suspense fallback={<p className="page-loading">Loading the map…</p>}>
        <MapPage />
      </Suspense>
    ),
  },
  // Unknown URLs show the showcase
  { path: "*", element: <ShowcasePage /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
