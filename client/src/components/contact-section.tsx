import { Card, CardContent } from '@/components/ui/card';
import { CONTACT_INFO } from '@/lib/constants';

export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-deep-charcoal via-charcoal to-deep-navy" data-testid="contact-section">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6" data-testid="contact-title" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              <span className="text-golden-light">VISIT</span>
              <br />
              <span className="text-cricket-ball-red">SAYHOWZZAT</span>
            </h2>
            <p className="text-xl text-spotlight-glow max-w-3xl mx-auto" data-testid="contact-subtitle">
              Located in the heart of Hisar, easily accessible and open 18 hours a day
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <Card className="glassmorphism rounded-2xl p-8" data-testid="contact-info-card">
              <CardContent className="p-0">
                <h3 className="text-3xl font-bold mb-8 text-golden-light" style={{ fontFamily: 'Montserrat, sans-serif' }}>GET IN TOUCH</h3>
                
                <div className="space-y-8">
                  <div className="flex items-start space-x-4" data-testid="contact-location">
                    <div className="w-16 h-16 bg-gradient-to-br from-cricket-ball-red to-red-700 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                      <i className="fas fa-map-marker-alt text-spotlight-glow text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-cricket-ball-red mb-2 text-lg">Location</h4>
                      <p className="text-spotlight-glow leading-relaxed">{CONTACT_INFO.address}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4" data-testid="contact-phone">
                    <div className="w-16 h-16 bg-gradient-to-br from-golden-light to-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                      <i className="fas fa-phone text-deep-charcoal text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-golden-light mb-2 text-lg">Phone & WhatsApp</h4>
                      <p className="text-spotlight-glow leading-relaxed">{CONTACT_INFO.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4" data-testid="contact-hours">
                    <div className="w-16 h-16 bg-gradient-to-br from-cricket-green to-green-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                      <i className="fas fa-clock text-spotlight-glow text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-cricket-green mb-2 text-lg">Operating Hours</h4>
                      <p className="text-spotlight-glow leading-relaxed">{CONTACT_INFO.timing}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4" data-testid="contact-social">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                      <i className="fab fa-instagram text-spotlight-glow text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-purple-400 mb-2 text-lg">Follow Us</h4>
                      <p className="text-spotlight-glow leading-relaxed">{CONTACT_INFO.instagram}</p>
                    </div>
                  </div>
                </div>

                {/* Social Media Links */}
                <div className="mt-8 pt-6 border-t border-white/10" data-testid="social-media-links">
                  <h4 className="font-semibold mb-4">Follow Us</h4>
                  <div className="flex space-x-4">
                    <a 
                      href={`https://instagram.com/${CONTACT_INFO.social.instagram.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-cricket-green rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                      data-testid="link-instagram"
                    >
                      <i className="fab fa-instagram"></i>
                    </a>
                    <a 
                      href={`https://facebook.com/${CONTACT_INFO.social.facebook}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-cricket-orange rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                      data-testid="link-facebook"
                    >
                      <i className="fab fa-facebook"></i>
                    </a>
                    <a 
                      href={`https://youtube.com/${CONTACT_INFO.social.youtube}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-cricket-yellow rounded-full flex items-center justify-center text-deep-navy hover:scale-110 transition-transform"
                      data-testid="link-youtube"
                    >
                      <i className="fab fa-youtube"></i>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Map or Facility Image */}
            <Card className="glassmorphism rounded-2xl p-8" data-testid="facility-location-card">
              <CardContent className="p-0">
                <h3 className="text-2xl font-poppins font-bold mb-6 text-cricket-green">Find Us</h3>
                <img 
                  src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300"
                  alt="SayHowzzat facility exterior" 
                  className="w-full h-64 object-cover rounded-xl enhanced-image mb-6" 
                  data-testid="facility-exterior-image"
                />
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between" data-testid="distance-info">
                    <span className="text-gray-300">Distance from city center:</span>
                    <span className="font-semibold text-cricket-green">2.5 km</span>
                  </div>
                  <div className="flex items-center justify-between" data-testid="parking-info">
                    <span className="text-gray-300">Parking available:</span>
                    <span className="font-semibold text-cricket-green">Free</span>
                  </div>
                  <div className="flex items-center justify-between" data-testid="transport-info">
                    <span className="text-gray-300">Public transport:</span>
                    <span className="font-semibold text-cricket-green">Bus stop nearby</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Book Button */}
          <div className="text-center mt-12">
            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-gradient-to-r from-cricket-green to-cricket-orange hover:from-green-600 hover:to-orange-600 px-8 py-4 rounded-full text-white font-semibold text-lg transition-all magnetic-btn shadow-2xl"
              data-testid="whatsapp-book-button"
            >
              <i className="fab fa-whatsapp mr-3 text-xl"></i>
              Book on WhatsApp Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
