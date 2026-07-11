import PYQSection from "../components/PYQSection";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";
import Subjects from "../components/Subjects";
import AISection from "../components/AISection";
import AIChatbot from "../components/AIChatbot";
function Home() {
  return (
    <>
      <Navbar />

      <div className="pt-24">
        <Hero />
        <Stats />
        <Features />
        <Subjects />
        <AISection />
        <AIChatbot />
        <PYQSection />
      </div>
    </>
  );
}

export default Home;