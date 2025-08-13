import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CONTACT_INFO } from '@/lib/constants';
import { Link } from 'react-router-dom';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 glassmorphism-dark" data-testid="main-navigation">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3" data-testid="logo-section">
            <div className="w-12 h-12 bg-gradient-to-r from-cricket-ball-red to-golden-light rounded-full flex items-center justify-center shadow-lg">
              <i className="fas fa-baseball-ball text-spotlight-glow text-xl"></i>
            </div>
            <h1 className="text-2xl font-bold text-spotlight-glow" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              <span className="text-cricket-ball-red">SAY</span>
              <span className="text-golden-light">HOWZZAT</span>
            </h1>
          </Link>
          
          <div className="hidden md:flex space-x-8" data-testid="desktop-menu">
            <Link to="/" className="text-spotlight-glow hover:text-golden-light transition-colors font-semibold flex items-center" data-testid="nav-home">
              <i className="fas fa-home mr-2"></i>Home
            </Link>
            <Link to="/facilities" className="text-spotlight-glow hover:text-golden-light transition-colors font-semibold flex items-center" data-testid="nav-facilities">
              <i className="fas fa-building mr-2"></i>Facilities
            </Link>
            <Link to="/booking" className="text-spotlight-glow hover:text-golden-light transition-colors font-semibold flex items-center" data-testid="nav-booking">
              <i className="fas fa-calendar mr-2"></i>Book Now
            </Link>
            <Link to="/about" className="text-spotlight-glow hover:text-golden-light transition-colors font-semibold flex items-center" data-testid="nav-about">
              <i className="fas fa-info-circle mr-2"></i>About
            </Link>
            <Link to="/contact" className="text-spotlight-glow hover:text-golden-light transition-colors font-semibold flex items-center" data-testid="nav-contact">
              <i className="fas fa-phone mr-2"></i>Contact
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-cricket-green hover:bg-green-600 px-6 py-2 rounded-full text-white font-semibold transition-all magnetic-btn"
              data-testid="whatsapp-button"
            >
              <i className="fab fa-whatsapp mr-2"></i>Book Now
            </a>
            
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
              data-testid="mobile-menu-button"
            >
              <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-white/10" data-testid="mobile-menu">
            <div className="flex flex-col space-y-4">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-cricket-green transition-colors text-left" data-testid="mobile-nav-home">Home</Link>
              <Link to="/facilities" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-cricket-green transition-colors text-left" data-testid="mobile-nav-facilities">Facilities</Link>
              <Link to="/booking" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-cricket-green transition-colors text-left" data-testid="mobile-nav-booking">Book Now</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-cricket-green transition-colors text-left" data-testid="mobile-nav-about">About</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-cricket-green transition-colors text-left" data-testid="mobile-nav-contact">Contact</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
