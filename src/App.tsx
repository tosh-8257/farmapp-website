import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { EcosystemSection } from "./components/EcosystemSection";
import { SecuritySection } from "./components/SecuritySection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { Footer } from "./components/Footer";

function AuroraField() {
  return (
    <div className="aurora-field" aria-hidden="true">
      <div className="aurora-orb aurora-emerald" />
      <div className="aurora-orb aurora-cyan" />
      <div className="aurora-orb aurora-gold" />
      <div className="aurora-orb aurora-teal" />
      <div className="aurora-orb aurora-violet" />
      <div className="aurora-ribbon aurora-ribbon-1" />
      <div className="aurora-ribbon aurora-ribbon-2" />
      <div className="aurora-ribbon aurora-ribbon-3" />
      <div className="hud-grid" />
      <div className="hud-scan" />
      <div className="aurora-grain" />
    </div>
  );
}

export function App() {
  return (
    <div className="relative min-h-screen text-[#F1F5F3]">
      <AuroraField />
      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <EcosystemSection />
          <SecuritySection />
          <HowItWorksSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
