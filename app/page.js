import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Benefits from "../components/Benefits";
import Introduction from "../components/Introduction";
import Branding from "../components/Branding";
import FeatureShowcase from "../components/FeatureShowcase";
import Stats from "../components/Stats";
import Faq from "../components/Faq";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Benefits />
      <Introduction />
      <Branding />
      <FeatureShowcase />
      <Stats />
      <Faq />
      <CallToAction />
      <Footer />
    </>
  );
}
