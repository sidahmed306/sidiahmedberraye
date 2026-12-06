import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { CvSection } from "@/components/CvSection";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { InteractiveTerminal } from "@/components/InteractiveTerminal";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <CvSection />
      <Contact />
      <Footer />
      <InteractiveTerminal />
    </main>
  );
}
