import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import ShowcasePage from "./pages/ShowcasePage";
import AuthProvider from "./auth/AuthProvider";

// The map page is downloaded only when someone opens it: the showcase (the
// first page a visitor sees) doesn't load Leaflet or the search index.
const MapPage = lazy(() => import("./pages/MapPage"));
// TEMPORARY: the icon design page. Remove with pages/IconsPage.* once the icons are chosen.
const IconsPage = lazy(() => import("./pages/IconsPage"));

const router = createBrowserRouter([
  { path: "/", element: <ShowcasePage /> },
  {
    path: "/schools-suburbs",
    element: (
      // Shown while the map page's code downloads (a moment)
      // AuthProvider: who is signed in. Only around the map page, so the
      // showcase doesn't load Google's sign-in script.
      <AuthProvider>
        <Suspense fallback={<p className="page-loading">Loading the map…</p>}>
          <MapPage />
        </Suspense>
      </AuthProvider>
    ),
  },
  {
    path: "/icons",
    element: (
      <Suspense fallback={null}>
        <IconsPage />
      </Suspense>
    ),
  },
  // Unknown URLs show the showcase
  { path: "*", element: <ShowcasePage /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
