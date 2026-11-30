import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Process from "./components/Process";
import Pricing from "./components/Pricing";
import Fit from "./components/Fit";
import WhyMansi from "./components/WhyMansi";
import Stories from "./components/Stories";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppBubble from "./components/WhatsAppBubble";
import StickyMobileCTA from "./components/StickyMobileCTA";
import { LegalProvider } from "./components/Legal";
import { useLenis } from "./hooks/useLenis";
import { Cursor } from "./components/motion/Cursor";
import { ScrollProgress } from "./components/motion/ScrollProgress";
import { SproutProgress } from "./components/motion/SproutProgress";

export default function App() {
  useLenis();

  return (
    <MotionConfig reducedMotion="user">
      <LegalProvider>
        <div className="min-h-screen bg-cream font-sans">
          <a className="skip-link" href="#main-content" data-testid="skip-to-content-link">
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            <Hero />
            <WhyMansi />
            <About />
            <Stories />
            <Services />
            <Process />
            <Pricing />
            <Fit />
            <Contact />
          </main>
          <Footer />
          <WhatsAppBubble />
          <StickyMobileCTA />
          <ScrollProgress />
          <SproutProgress />
          <Cursor />
        </div>
      </LegalProvider>
    </MotionConfig>
  );
}
