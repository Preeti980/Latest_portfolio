import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import ParticleField from "@/components/ParticleField";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-navy-900">
      <CustomCursor />
      <ParticleField />
      <div className="grid-bg fixed inset-0 pointer-events-none z-0" />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
