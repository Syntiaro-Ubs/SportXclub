import { Outlet, ScrollRestoration, useLocation } from "react-router";
import { Navbar } from "./components/navbar";
import { Footer } from "./components/footer";
import { AnimatedBackground } from "./components/animated-background";
import { useSeo } from "./hooks/use-seo";

const SEO_BY_PATH = {
  "/": {
    title: "SportXClub | Premium Sports Venue Booking",
    description:
      "SportXClub helps you discover and book premium turfs, courts, and sports venues. Check availability, book instantly, and play.",
  },
  "/venues": {
    title: "Explore Venues | SportXClub",
    description:
      "Browse premium sports venues and turfs near you with SportXClub. Filter by sport, search by area, and book in minutes.",
  },
  "/tournaments": {
    title: "How It Works | SportXClub",
    description:
      "Learn how SportXClub works: find a venue, check availability, pay securely, and get ready to play.",
  },
  "/turf-onboarding": {
    title: "List Your Turf | SportXClub",
    description:
      "Partner with SportXClub and list your turf to reach more players. Share details, facilities, and timings in one place.",
  },
  "/about": {
    title: "About | SportXClub",
    description:
      "Discover SportXClub's mission to make sports venue booking seamless for players and venue owners.",
  },
  "/contact": {
    title: "Contact | SportXClub",
    description:
      "Contact SportXClub for partnerships, support, or general questions. We're here to help.",
  },
};

export function RootLayout() {
  const location = useLocation();
  const seo = SEO_BY_PATH[location.pathname] || SEO_BY_PATH["/"];

  useSeo({ ...seo, pathname: location.pathname });

  return (
    <div className="relative min-h-screen bg-transparent overflow-x-hidden">
      <AnimatedBackground />
      <Navbar />
      <Outlet />
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
