import React from "react";
import "./App.css";
import Navbar from "./components/layout/Navbar";
import HeroSections from "./components/hero/HeroSections";
import About from "./components/home/About";
import Services from "./components/services/Services";
import SkillsAll from "./components/skills/SkillsAll";
import ExpirenceCard from "./components/expirence/ExpirenceCard.jsx";
import Projects from "./components/projects/Projects";
import Educations from "./components/edu/Educations";
import TopRatedFreelancer from "./components/hire/TopRatedFreelancer";
import Contact from "./components/skills/Contact.jsx";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-on-brand"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="mx-auto max-w-6xl px-5 sm:px-8">
        <HeroSections />
        <About />
        <Services />
        <SkillsAll />
        <ExpirenceCard />
        <Projects />
        <Educations />
        <TopRatedFreelancer />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
