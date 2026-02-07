import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import SkillsSection from "@/components/SkillSection";
import Projects from "@/components/Projects";

export default function Home() {
  return <div>
    <Navbar/>
    <main>
      <Hero/>
      <AboutSection/>
      <SkillsSection/>
      <Projects/>
      <ContactSection/>
    </main>
    <Footer/>
  </div>;
}
