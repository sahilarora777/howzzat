
import { Footer } from '@/components/footer';
import { Navigation } from '@/components/navigation';
import { Facility3DSlider } from '@/components/facility-3d-slider';


export default function Facilities() {
  return (
    <div className="min-h-screen bg-deep-charcoal text-white overflow-x-hidden" data-testid="facilities-page">
      <Navigation />
      <Facility3DSlider />
      <Footer />
    </div>
  );
}
