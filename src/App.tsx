import Navbar from "./components/layout/Navbar";
import FloatingDecorations from "./components/layout/FloatingDecorations";

import HeroSection from "./sections/HeroSection";
import CalendarSection from "./sections/CalendarSection";
import MemoriesSection from "./sections/MemoriesSection";
import TimelineSection from "./sections/TimelineSection";
import ShayariSection from "./sections/ShayariSection";
import LoveLetterSection from "./sections/LoveLetterSection";
import FinalSurpriseSection from "./sections/FinalSurpriseSection";
import Footer from "./components/layout/Footer";
import BackToTop from "./components/common/BackToTop";

function App() {
  return (
    <>
      <FloatingDecorations />

      <Navbar />

      <main>
        <HeroSection />
        <CalendarSection />
        <MemoriesSection />
        <TimelineSection />
        <ShayariSection />
        <LoveLetterSection />
        <FinalSurpriseSection />
      </main>

      <Footer />

      <BackToTop />
    </>
  );
}

export default App;
