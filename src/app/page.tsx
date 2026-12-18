import Hero from "@/components/Hero";
import About from "@/components/About";
import FlightNotes from "@/components/FlightNotes";
import TechMarquee from "@/components/TechMarquee";
import WhatIDo from "@/components/WhatIDo";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import FloatingDock from "@/components/FloatingDock";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <FlightNotes />
      <Projects />
      <Experience />
      <TechMarquee />
      <WhatIDo />
      <Contact />
      <FloatingDock />
    </>
  );
}
