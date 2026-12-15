import {
  cbeSubjectGroups,
  downloads,
  externalResources,
} from "@/data/academics";
import { gallery, testimonials } from "@/data/community";
import {
  about,
  heroSlides,
  leadership,
  middleLeadership,
  missionVision,
  newsItems,
  welcome,
} from "@/data/home";
import { site } from "@/data/site";
import { useDocumentTitle } from "@/hooks/use-document-title";
import { CbeSection } from "@/features/home/cbe-section";
import { ContactSection } from "@/features/home/contact-section";
import { GallerySection } from "@/features/home/gallery-section";
import { HeroCarousel } from "@/features/home/hero-carousel";
import {
  AboutSection,
  LeadershipSection,
  MissionVisionSection,
  WelcomeSection,
} from "@/features/home/intro-sections";
import { NewsSection } from "@/features/home/news-section";
import { ResourcesSection } from "@/features/home/resources-section";
import { TestimonialsSection } from "@/features/home/testimonials-section";

export function HomePage() {
  useDocumentTitle("Home");

  return (
    <>
      <HeroCarousel slides={heroSlides} title={site.name} />
      <div className="mx-auto flex max-w-6xl flex-col gap-20 px-4 py-16 md:px-8">
        <WelcomeSection content={welcome} />
        <LeadershipSection statements={leadership} />
        <MissionVisionSection blocks={missionVision} />
        <LeadershipSection statements={middleLeadership} />
        <AboutSection blocks={about} />
        <NewsSection items={newsItems} />
        <CbeSection groups={cbeSubjectGroups} />
        <ResourcesSection downloads={downloads} links={externalResources} />
        <ContactSection />
        <GallerySection images={gallery} />
        <TestimonialsSection items={testimonials} />
      </div>
    </>
  );
}
