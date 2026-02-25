import { useState, useEffect } from "react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { PlatformDirections } from "./components/PlatformDirections";
import { HowItWorks } from "./components/HowItWorks";
import { HouseSystem } from "./components/HouseSystem";
import { Stats } from "./components/Stats";
import { TargetAudience } from "./components/TargetAudience";
import { PrizeSection } from "./components/PrizeSection";
import { ComparisonSection } from "./components/ComparisonSection";
import { StoryWinners } from "./components/StoryWinners";
import { Testimonials } from "./components/Testimonials";
import { Pricing } from "./components/Pricing";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import { CursorGlow } from "./components/CursorGlow";
import { BottomNav } from "./components/BottomNav";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen" style={{ background: "#0F0F1A" }}>
      <CursorGlow />
      <BottomNav />
      <Navbar />
      <HeroSection />
      <StoryWinners />

      <PlatformDirections />

      <HowItWorks />

      <Stats />

      <HouseSystem />

      <TargetAudience />
      <PrizeSection />
      <ComparisonSection />

      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;