import { Navbar } from "@/components/Navbar";
import { ChapterProgressNav } from "@/components/ChapterProgressNav";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { EngineeringEvolutionSection } from "@/components/evolution/EngineeringEvolutionSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <ChapterProgressNav />
      <HeroSection />
      <ProjectsSection />
      <EngineeringEvolutionSection />
      <CertificatesSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
