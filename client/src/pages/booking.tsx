
import { Footer } from '@/components/footer';
import { Navigation } from '@/components/navigation';
import { EnhancedBookingSection } from '@/components/enhanced-booking-section';
export default function Booking() {
  return (
    <div className="min-h-screen bg-deep-charcoal text-white overflow-x-hidden" data-testid="booking-page">
      <Navigation />
      <EnhancedBookingSection />
      <Footer />
    </div>
  );
}
