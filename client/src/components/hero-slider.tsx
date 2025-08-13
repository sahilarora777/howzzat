import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { FACILITY_IMAGES } from '@/lib/constants';

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [stats, setStats] = useState({
    bookingsThisMonth: 1248,
    facilitiesAvailable: 5,
    ratingAverage: 4.9
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % FACILITY_IMAGES.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const handleBookingOpen = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFacilityTour = () => {
    const facilitiesSection = document.getElementById('facilities');
    if (facilitiesSection) {
      facilitiesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="facility-slider relative" data-testid="hero-slider">
      {/* Background Slides */}
      {FACILITY_IMAGES.map((image, index) => (
        <div 
          key={index}
          className={`slide ${index === currentSlide ? 'active' : ''}`}
          data-testid={`slide-${index}`}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center enhanced-image"
            style={{ backgroundImage: `url(${image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-deep-navy/80 via-transparent to-deep-navy/60" />
        </div>
      ))}

      {/* Hero Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center px-6 max-w-6xl mx-auto">
          <div className="glassmorphism rounded-3xl p-8 md:p-12 mb-8">
            <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6 animate-float" data-testid="hero-title">
              <span className="text-cricket-green">Say</span>
              <span className="text-cricket-orange">Howzzat</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 font-light" data-testid="hero-subtitle">
              Premium Cricket Academy & Training Facility
            </p>
            <p className="text-lg md:text-xl mb-8 text-gray-300" data-testid="hero-description">
              Professional Indoor Cricket • Bowling Machines • Expert Coaching
            </p>
            
            {/* Live Stats Ticker */}
            <div className="flex flex-wrap justify-center gap-6 mb-8" data-testid="stats-ticker">
              <div className="glassmorphism rounded-xl px-6 py-3 text-center" data-testid="stat-bookings">
                <div className="text-2xl font-bold text-cricket-yellow">{stats.bookingsThisMonth.toLocaleString()}+</div>
                <div className="text-sm text-gray-300">Bookings This Month</div>
              </div>
              <div className="glassmorphism rounded-xl px-6 py-3 text-center" data-testid="stat-facilities">
                <div className="text-2xl font-bold text-cricket-green">{stats.facilitiesAvailable}</div>
                <div className="text-sm text-gray-300">Cricket Nets Available</div>
              </div>
              <div className="glassmorphism rounded-xl px-6 py-3 text-center" data-testid="stat-rating">
                <div className="text-2xl font-bold text-cricket-orange">{stats.ratingAverage}★</div>
                <div className="text-sm text-gray-300">Customer Rating</div>
              </div>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center" data-testid="cta-buttons">
            <Button
              onClick={handleBookingOpen}
              className="bg-cricket-green hover:bg-green-600 px-8 py-4 rounded-full text-white font-semibold text-lg transition-all magnetic-btn shadow-lg"
              data-testid="button-book-slot"
            >
              <i className="fas fa-calendar mr-2"></i>Book Your Slot
            </Button>
            <Button
              onClick={handleFacilityTour}
              variant="outline"
              className="glassmorphism hover:bg-white/20 px-8 py-4 rounded-full text-white font-semibold text-lg transition-all magnetic-btn border-white/30"
              data-testid="button-virtual-tour"
            >
              <i className="fas fa-play mr-2"></i>Virtual Tour
            </Button>
          </div>
        </div>
      </div>

      {/* Slider Navigation */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3" data-testid="slider-navigation">
        {FACILITY_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? 'bg-cricket-green' : 'bg-white/50'
            }`}
            data-testid={`slider-dot-${index}`}
          />
        ))}
      </div>
    </section>
  );
}
