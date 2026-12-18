import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { EcosystemSection } from "./components/EcosystemSection";
import { SecuritySection } from "./components/SecuritySection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { Footer } from "./components/Footer";

export function App() {
  return (
    <div className="min-h-screen bg-[#040807] text-[#F1F5F3]">
      <Navbar />
      <main>
        <HeroSection />
        <EcosystemSection />
        <SecuritySection />
        <HowItWorksSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
