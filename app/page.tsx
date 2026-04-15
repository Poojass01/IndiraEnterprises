import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MissionVision from "@/components/MissionVision";
import Founder from "@/components/Founder";
import WhyRenovate from "@/components/WhyRenovate";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Founder />
        <MissionVision />
        <WhyRenovate />
        <Services />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
