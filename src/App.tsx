import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppBubble from "./components/WhatsAppBubble";
import StickyMobileCTA from "./components/StickyMobileCTA";
import { LegalPage } from "./components/Legal";
import { useLenis } from "./hooks/useLenis";
import { Cursor } from "./components/motion/Cursor";
import { ScrollProgress } from "./components/motion/ScrollProgress";
import { SproutProgress } from "./components/motion/SproutProgress";
import HomePage from "./pages/HomePage";
import RecipesHubPage from "./pages/RecipesHubPage";
import RecipePage from "./pages/RecipePage";
import ConditionPage from "./pages/ConditionPage";
import NotFoundPage from "./pages/NotFoundPage";
import type { LegalKind } from "./lib/legal";

const LEGAL_ROUTES: Record<string, LegalKind> = {
  "/privacy": "privacy",
  "/terms": "terms",
  "/refunds": "refund",
  "/disclaimer": "disclaimer",
};

function currentPath() {
  const path = window.location.pathname
    .replace(/\/index\.html$/, "")
    .replace(/\/+$/, "");
  return path === "" ? "/" : path;
}

function Page() {
  const path = currentPath();

  if (path === "/" || path === "/index.html") return <HomePage />;
  if (path === "/recipes") return <RecipesHubPage />;

  if (path.startsWith("/recipes/")) {
    const slug = decodeURIComponent(path.slice("/recipes/".length));
    return <RecipePage slug={slug} />;
  }

  if (path.startsWith("/programmes/")) {
    const slug = decodeURIComponent(path.slice("/programmes/".length));
    return <ConditionPage slug={slug} />;
  }

  const legalKind = LEGAL_ROUTES[path];
  if (legalKind) return <LegalPage kind={legalKind} />;

  return <NotFoundPage />;
}

export default function App() {
  useLenis();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-cream font-sans">
        <a
          className="skip-link"
          href="#main-content"
          data-testid="skip-to-content-link"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <Page />
        </main>
        <Footer />
        <WhatsAppBubble />
        <StickyMobileCTA />
        <ScrollProgress />
        <SproutProgress />
        <Cursor />
      </div>
    </MotionConfig>
  );
}
