import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import WhyMe from "@/components/WhyMe";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import NoiseOverlay from "@/components/NoiseOverlay";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <main className="bg-[#0A0A0B] min-h-screen relative selection:bg-[#00FF9D] selection:text-[#0A0A0B] overflow-hidden">
      <NoiseOverlay />
      <CustomCursor />
      <Navigation />

      <div className="relative z-10">
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <WhyMe />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
