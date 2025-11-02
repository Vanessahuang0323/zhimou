import { HeroSection } from '@/components/home/HeroSection';
import { ValueProposition } from '@/components/home/ValueProposition';
import { FeaturedProjects } from '@/components/home/FeaturedProjects';
import { ServiceOverview } from '@/components/home/ServiceOverview';
import { ImpactMetrics } from '@/components/home/ImpactMetrics';
import { LatestArticles } from '@/components/home/LatestArticles';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <ValueProposition />
      <FeaturedProjects />
      <ServiceOverview />
      <ImpactMetrics />
      <LatestArticles />
    </div>
  );
}

