
import { Footer } from '@/components/footer';
import { Navigation } from '@/components/navigation';
import { ContactSection } from '@/components/contact-section';

export default function Contact() {
  return (
    <div className="min-h-screen bg-deep-charcoal text-white overflow-x-hidden" data-testid="contact-page">
      <Navigation />
      <ContactSection />
      <Footer />
    </div>
  );
}
