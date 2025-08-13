import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-deep-navy border-t border-white/10 py-10" data-testid="main-footer">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 md:gap-4">
          {/* Logo and About */}
          <div className="flex flex-col items-center md:items-start mb-2 md:mb-0 max-w-xs">
            <Link to="/" className="flex items-center space-x-3 mb-3" data-testid="footer-logo">
              <div className="w-12 h-12 bg-gradient-to-r from-cricket-ball-red to-golden-light rounded-full flex items-center justify-center shadow-lg">
                <i className="fas fa-baseball-ball text-spotlight-glow text-xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-spotlight-glow" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                <span className="text-cricket-ball-red">SAY</span>
                <span className="text-golden-light">HOWZZAT</span>
              </h3>
            </Link>
            <p className="text-gray-400 mb-2 text-center md:text-left" data-testid="footer-description">
              Premium Cricket Academy & Training Facility in Hisar.<br/>
              World-class nets, coaching, and ground booking for all ages.<br/>
              <span className="text-golden-light font-semibold">#PlayLikeAPro</span> <span className="text-cricket-ball-red font-semibold">#UnleashYourGame</span>
            </p>
            <p className="text-sm text-spotlight-glow mb-2 text-center md:text-left">
              <span className="font-bold text-golden-light">New:</span> Night sessions, AI-powered coaching, instant online booking, and more!
            </p>
            <p className="text-gray-500 text-xs md:text-sm" data-testid="footer-address">
              Opposite HDFC Bank, Jindal Chowk, Hisar, Haryana
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start min-w-[140px]">
            <h3 className="text-2xl font-bold text-golden-light mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-white hover:text-golden-light flex items-center"><i className="fas fa-home mr-2"></i>Home</Link></li>
              <li><Link to="/facilities" className="text-white hover:text-golden-light flex items-center"><i className="fas fa-building mr-2"></i>Facilities</Link></li>
              <li><Link to="/booking" className="text-white hover:text-golden-light flex items-center"><i className="fas fa-calendar mr-2"></i>Book Now</Link></li>
              <li><Link to="/about" className="text-white hover:text-golden-light flex items-center"><i className="fas fa-info-circle mr-2"></i>About</Link></li>
              <li><Link to="/contact" className="text-white hover:text-golden-light flex items-center"><i className="fas fa-phone mr-2"></i>Contact</Link></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="flex flex-col items-center md:items-end min-w-[180px]">
            <h3 className="text-2xl font-bold text-golden-light mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Contact
            </h3>
            <p className="text-white mb-1 flex items-center"><i className="fas fa-phone mr-2"></i>+91 80130 88898</p>
            <p className="text-white mb-1 flex items-center"><i className="fas fa-envelope mr-2"></i>info@sayhowzzat.com</p>
            <div className="flex space-x-3 mt-2">
              <a href="https://wa.me/918013088898" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-600 text-xl"><i className="fab fa-whatsapp"></i></a>
              <a href="https://instagram.com/sayhouzzat" target="_blank" rel="noopener noreferrer" className="text-pink-400 hover:text-pink-600 text-xl"><i className="fab fa-instagram"></i></a>
              <a href="https://facebook.com/sayhouzzat" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-600 text-xl"><i className="fab fa-facebook"></i></a>
              <a href="https://youtube.com/sayhouzzat" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-600 text-xl"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
        </div>
        <div className="text-center mt-8">
          <p className="text-gray-500 text-xs md:text-sm" data-testid="footer-copyright">
            © 2025 SayHowzzat. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
