import React from "react";
import "./App.css";
import Navbar from "./components/layout/Navbar";
import HeroSections from "./components/hero/HeroSections";
import About from "./components/home/About";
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
      <div className="pointer-events-none fixed inset-0 bg-dot-grid opacity-30" />
      <Navbar />
      <main className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <HeroSections />
        <About />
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
