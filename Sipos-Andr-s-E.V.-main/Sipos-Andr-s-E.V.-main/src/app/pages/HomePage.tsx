import { HeroSection } from "../components/home/HeroSection";
import { ServicesSection } from "../components/home/ServicesSection";
import { TrustIndicators } from "../components/home/TrustIndicators";
import { ProjectsGallery } from "../components/home/ProjectsGallery";
import { AboutSection } from "../components/home/AboutSection";
import { ContactForm } from "../components/home/ContactForm";
import { CTASection } from "../components/home/CTASection";

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <ServicesSection />
      <TrustIndicators />
      <ProjectsGallery />
      <AboutSection />
      <CTASection />
      <ContactForm />
    </div>
  );
}
