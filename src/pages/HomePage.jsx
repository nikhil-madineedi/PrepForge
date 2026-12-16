import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import WelcomeSection from "../components/WelcomeSection";
import SubjectsSection from "../components/SubjectsSection";
import HowItWorksSection from "../components/HowItWorksSection";
import DifficultySection from "../components/DifficultySection";
import ImportantInfoSection from "../components/ImportantInfoSection";
import WarningSection from "../components/WarningSection";
import ComingSoonSection from "../components/ComingSoonSection";
import Footer from "../components/Footer";

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    document.title = "PrepForge — Build Skills. Track Progress. Get Placement Ready.";
    const scrollToId = location.state?.scrollTo;
    if (scrollToId) {
      setTimeout(() => {
        document.getElementById(scrollToId)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location.state]);

  return (
    <>
      <Navbar isHome />
      <main>
        <HeroSection />
        <WelcomeSection />
        <SubjectsSection />
        <HowItWorksSection />
        <DifficultySection />
        <ImportantInfoSection />
        <WarningSection />
        <ComingSoonSection />
      </main>
      <Footer />
    </>
  );
}
