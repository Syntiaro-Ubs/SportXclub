import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layout";
import { Home } from "./pages/home";
import { Venues } from "./pages/venues";
import { Tournaments } from "./pages/tournaments";
import { About } from "./pages/about";
import { Contact } from "./pages/contact";
import { TurfOnboarding } from "./pages/turf-onboarding";

const baseUrl = import.meta.env.BASE_URL || "/";
const basename =
  baseUrl === "/" || !baseUrl.startsWith("/") ? "/" : baseUrl.replace(/\/$/, "");

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "venues",
        Component: Venues,
      },
      {
        path: "tournaments",
        Component: Tournaments,
      },
      {
        path: "turf-onboarding",
        Component: TurfOnboarding,
      },
      {
        path: "about",
        Component: About,
      },
      {
        path: "contact",
        Component: Contact,
      },
    ],
  },
], { basename });
