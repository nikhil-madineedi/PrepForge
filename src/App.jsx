import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage";
import QuantitativeAptitudePage from "./pages/QuantitativeAptitudePage";
import DataInterpretationPage from "./pages/DataInterpretationPage";
import LogicalReasoningPage from "./pages/LogicalReasoningPage";
import VerbalAbilityPage from "./pages/VerbalAbilityPage";
import OperatingSystemsPage from "./pages/OperatingSystemsPage";
import ComputerNetworksPage from "./pages/ComputerNetworksPage";
import DbmsPage from "./pages/DbmsPage";
import SqlPage from "./pages/SqlPage";
import AdditionalSkillsPage from "./pages/AdditionalSkillsPage";
import BackupPage from "./pages/BackupPage";
import { trackPageView } from "./utils/analytics";

function PageViewTracker() {
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      trackPageView(document.title);
    }, 0);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <PageViewTracker />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/quantitative-aptitude" element={<QuantitativeAptitudePage />} />
        <Route path="/data-interpretation" element={<DataInterpretationPage />} />
        <Route path="/logical-reasoning" element={<LogicalReasoningPage />} />
        <Route path="/verbal-ability" element={<VerbalAbilityPage />} />
        <Route path="/operating-systems" element={<OperatingSystemsPage />} />
        <Route path="/computer-networks" element={<ComputerNetworksPage />} />
        <Route path="/dbms" element={<DbmsPage />} />
        <Route path="/sql" element={<SqlPage />} />
        <Route path="/additional-placement-skills" element={<AdditionalSkillsPage />} />
        <Route path="/backup" element={<BackupPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
