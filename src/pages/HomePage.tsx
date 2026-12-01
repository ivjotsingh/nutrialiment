import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Process from "../components/Process";
import Pricing from "../components/Pricing";
import Fit from "../components/Fit";
import WhyMansi from "../components/WhyMansi";
import Stories from "../components/Stories";
import Contact from "../components/Contact";
import { RecipeStrip } from "../components/RecipeStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyMansi />
      <About />
      <Stories />
      <Services />
      <Process />
      <Pricing />
      <Fit />
      <RecipeStrip />
      <Contact />
    </>
  );
}
