import { Navigation } from '@/components/navigation';
import { CricketHero3D } from '@/components/cricket-hero-3d';
import { Facility3DSlider } from '@/components/facility-3d-slider';
import { EnhancedBookingSection } from '@/components/enhanced-booking-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-deep-charcoal text-white overflow-x-hidden" data-testid="home-page">
      <Navigation />
      <CricketHero3D />
      <Facility3DSlider />
      <EnhancedBookingSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
