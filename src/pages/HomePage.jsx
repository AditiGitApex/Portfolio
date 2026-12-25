import { HeroSection } from '../components/sections/HeroSection';
import { TechMarquee } from '../components/sections/TechMarquee';
import { ExperienceEducationSection } from '../components/sections/ExperienceEducationSection';
import { SelectedProjectsSection } from '../components/sections/SelectedProjectsSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { AboutSection } from '../components/sections/AboutSection';
import { AchievementsSection } from '../components/sections/AchievementsSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { ResumeSection } from '../components/sections/ResumeSection';
import { FaqSection } from '../components/sections/FaqSection';
import { CtaSection } from '../components/sections/CtaSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <TechMarquee />
      <ExperienceEducationSection />
      <SelectedProjectsSection />
      <ServicesSection />
      <AboutSection />
      <AchievementsSection />
      <ProcessSection />
      <ResumeSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
