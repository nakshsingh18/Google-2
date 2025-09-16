import React, { useState } from "react";
import { Navigation } from "./components/Navigation";
import { HomePage } from "./components/HomePage";
import { SkillDNAProfiler } from "./components/SkillDNAProfiler";
import { FutureScapeHorizon } from "./components/FutureScapeHorizon";
import { AdaptiveSkillSprint } from "./components/AdaptiveSkillSprint";
import { AboutPage } from "./components/AboutPage";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <HomePage onTabChange={setActiveTab} />;
      case "skill-dna":
        return <SkillDNAProfiler />;
      case "futurescape":
        return <FutureScapeHorizon />;
      case "learning-sprints":
        return <AdaptiveSkillSprint />;
      case "about":
        return <AboutPage />;
      default:
        return <HomePage onTabChange={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="py-8">{renderContent()}</main>
    </div>
  );
}
