
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { AboutSection } from '@/components/about-section';

export default function About() {
  return (
    <div className="min-h-screen bg-deep-charcoal text-white overflow-x-hidden" data-testid="about-page">
      <Navigation />
      <AboutSection />
      <Footer />
    </div>
  );
}
