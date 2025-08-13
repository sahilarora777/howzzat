import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { FACILITY_IMAGES } from '@/lib/constants';

export function Facility3DSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % FACILITY_IMAGES.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % FACILITY_IMAGES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + FACILITY_IMAGES.length) % FACILITY_IMAGES.length);
  };

  const handleSliderInteraction = () => {
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000); // Resume auto-play after 10 seconds
  };

  const handleBookingOpen = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="facilities" className="py-20 bg-gradient-to-br from-deep-navy via-charcoal to-deep-charcoal" data-testid="facility-3d-slider">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6" data-testid="facilities-title">
            <span className="text-golden-light" style={{ fontFamily: 'Montserrat, sans-serif' }}>WORLD-CLASS</span>
            <br />
            <span className="text-cricket-ball-red" style={{ fontFamily: 'Montserrat, sans-serif' }}>FACILITIES</span>
          </h2>
          <p className="text-xl text-spotlight-glow max-w-3xl mx-auto" data-testid="facilities-subtitle">
            Experience cricket and football like never before with our state-of-the-art indoor and outdoor facilities
          </p>
        </div>

        {/* 3D Enhanced Image Slider */}
        <div className="relative max-w-6xl mx-auto mb-16" data-testid="facilities-slider">
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded-3xl shadow-2xl bg-black">
            {FACILITY_IMAGES.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                  index === currentSlide 
                    ? 'opacity-100 scale-100 z-10' 
                    : index === (currentSlide + 1) % FACILITY_IMAGES.length
                    ? 'opacity-30 scale-95 translate-x-full z-5'
                    : index === (currentSlide - 1 + FACILITY_IMAGES.length) % FACILITY_IMAGES.length
                    ? 'opacity-30 scale-95 -translate-x-full z-5'
                    : 'opacity-0 scale-90 z-0'
                }`}
                data-testid={`facility-slide-${index}`}
              >
                <img
                  src={image}
                  alt={`SayHowzzat Facility ${index + 1}`}
                  className={`w-full h-full object-cover object-center enhanced-image shadow-2xl ${index === currentSlide ? 'animate-zoom-in' : ''}`}
                  style={{
                    aspectRatio: '21/9',
                    maxHeight: '600px',
                    width: '100%',
                    height: '100%',
                    filter: index === currentSlide 
                      ? 'saturate(1.5) contrast(1.3) brightness(1.13) hue-rotate(12deg) drop-shadow(0 8px 32px #FFD70088) contrast(1.15)'
                      : 'saturate(1.2) contrast(1.15) brightness(0.9) hue-rotate(5deg) contrast(1.08)',
                    imageRendering: 'auto',
                  }}
                  srcSet={image + ' 1x, ' + image + ' 2x, ' + image + ' 3x'}
                  sizes="(max-width: 768px) 100vw, 1200px"
                  loading="eager"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/80 via-transparent to-golden-light/30" />
                {/* Animated overlay for vibrancy */}
                {index === currentSlide && (
                  <div className="absolute inset-0 pointer-events-none animate-fade-in bg-gradient-to-br from-golden-light/10 via-cricket-ball-red/10 to-golden-light/10" />
                )}
                <style>{`
                  @keyframes zoomIn {
                    0% { transform: scale(1); }
                    100% { transform: scale(1.06); }
                  }
                  .animate-zoom-in {
                    animation: zoomIn 4s ease-in-out forwards;
                  }
                  @keyframes fadeIn {
                    0% { opacity: 0; }
                    100% { opacity: 1; }
                  }
                  .animate-fade-in {
                    animation: fadeIn 1.2s ease-in;
                  }
                `}</style>
              </div>
            ))}

            {/* Image Enhancement Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-cricket-ball-red/10 via-transparent to-golden-light/10 pointer-events-none" />

            {/* Navigation Controls */}
            <button
              onClick={() => { prevSlide(); handleSliderInteraction(); }}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 glassmorphism rounded-full p-3 hover:bg-cricket-ball-red/20 transition-all magnetic-btn"
              data-testid="slider-prev"
            >
              <i className="fas fa-chevron-left text-spotlight-glow text-xl"></i>
            </button>
            <button
              onClick={() => { nextSlide(); handleSliderInteraction(); }}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 glassmorphism rounded-full p-3 hover:bg-cricket-ball-red/20 transition-all magnetic-btn"
              data-testid="slider-next"
            >
              <i className="fas fa-chevron-right text-spotlight-glow text-xl"></i>
            </button>

            {/* Slide Content Overlay */}
            <div className="absolute bottom-8 left-8 right-8 z-20">
              <div className="glassmorphism rounded-2xl p-6">
                <h3 className="text-2xl md:text-3xl font-bold mb-2 text-golden-light" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {currentSlide === 0 && 'PREMIUM CRICKET NETS'}
                  {currentSlide === 1 && 'BOWLING MACHINE SETUP'}
                  {currentSlide === 2 && 'INDOOR PRACTICE AREA'}
                  {currentSlide === 3 && 'OUTDOOR GROUND FACILITIES'}
                  {currentSlide === 4 && 'PROFESSIONAL COACHING ZONE'}
                  {currentSlide === 5 && 'COMPLETE FACILITY VIEW'}
                </h3>
                <p className="text-spotlight-glow mb-4">
                  {currentSlide === 0 && 'State-of-the-art indoor cricket nets with professional lighting and safety features.'}
                  {currentSlide === 1 && 'Advanced bowling machines with variable speed and swing control for realistic practice.'}
                  {currentSlide === 2 && 'Climate-controlled indoor practice areas for year-round training sessions.'}
                  {currentSlide === 3 && 'Expansive outdoor grounds perfect for team practice and tournaments.'}
                  {currentSlide === 4 && 'Dedicated coaching zones with expert trainers and modern equipment.'}
                  {currentSlide === 5 && 'Complete facility overview showcasing our world-class cricket academy.'}
                </p>
                <Button
                  onClick={handleBookingOpen}
                  className="bg-gradient-to-r from-cricket-ball-red to-red-700 hover:from-red-700 hover:to-cricket-ball-red text-spotlight-glow font-bold px-6 py-3 rounded-full shadow-lg magnetic-btn"
                  data-testid="button-book-facility"
                >
                  <i className="fas fa-calendar mr-2"></i>Book This Facility
                </Button>
              </div>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-8 space-x-3" data-testid="slide-indicators">
            {FACILITY_IMAGES.map((_, index) => (
              <button
                key={index}
                onClick={() => { setCurrentSlide(index); handleSliderInteraction(); }}
                className={`w-4 h-4 rounded-full transition-all magnetic-btn ${
                  index === currentSlide 
                    ? 'bg-gradient-to-r from-cricket-ball-red to-golden-light scale-125 shadow-lg' 
                    : 'bg-spotlight-glow/30 hover:bg-spotlight-glow/60'
                }`}
                data-testid={`slide-indicator-${index}`}
              />
            ))}
          </div>
        </div>

        {/* Facility Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16" data-testid="facility-features">
          {[
            { icon: 'fas fa-shield-alt', title: 'Safety First', desc: 'Professional safety nets and equipment' },
            { icon: 'fas fa-clock', title: '24/7 Access', desc: 'Book sessions at your convenient time' },
            { icon: 'fas fa-medal', title: 'Expert Coaching', desc: 'Learn from certified cricket professionals' },
            { icon: 'fas fa-tools', title: 'Modern Equipment', desc: 'Latest bowling machines and training gear' }
          ].map((feature, index) => (
            <div key={index} className="glassmorphism rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300" data-testid={`feature-${index}`}>
              <div className="w-16 h-16 bg-gradient-to-br from-cricket-ball-red to-golden-light rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <i className={`${feature.icon} text-spotlight-glow text-2xl`}></i>
              </div>
              <h4 className="text-xl font-bold mb-2 text-golden-light" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {feature.title}
              </h4>
              <p className="text-gray-300">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Facility Details */}
        <div className="mt-16 glassmorphism rounded-3xl p-8 md:p-12" data-testid="facility-details">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6 text-cricket-ball-red" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                FACILITY HIGHLIGHTS
              </h3>
              <div className="space-y-4 text-spotlight-glow">
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-golden-light text-xl mt-1"></i>
                  <div>
                    <strong>Speed Up to 160 km/h</strong> - Professional bowling machine with Twin Balls
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-golden-light text-xl mt-1"></i>
                  <div>
                    <strong>Easy Line & Length Change Lever</strong> - Quick adjustment for varied practice
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-golden-light text-xl mt-1"></i>
                  <div>
                    <strong>Random Mode & Match Practice</strong> - Realistic game simulation
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-golden-light text-xl mt-1"></i>
                  <div>
                    <strong>World Class Machine</strong> - Premium equipment for professional training
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-golden-light text-xl mt-1"></i>
                  <div>
                    <strong>All Equipment Provided</strong> - Cricket bats, stumps, football at no extra cost
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="glassmorphism rounded-2xl p-6">
                <h4 className="text-xl font-bold mb-3 text-golden-light">Premium Facilities</h4>
                <div className="grid grid-cols-2 gap-3 text-sm text-spotlight-glow">
                  <div>• Dressing Room</div>
                  <div>• Rest Room</div>
                  <div>• Drinking Water</div>
                  <div>• CCTV Surveillance</div>
                  <div>• Parking</div>
                  <div>• Locker Facility</div>
                </div>
              </div>
              <div className="glassmorphism rounded-2xl p-6">
                <h4 className="text-xl font-bold mb-3 text-cricket-ball-red">Special Offers</h4>
                <div className="text-sm text-spotlight-glow space-y-2">
                  <div>• 40% Student Discount (5 AM to 4 PM, Mon-Fri)</div>
                  <div>• Ball charges applicable @₹70</div>
                  <div>• Advance booking for guaranteed slots</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}