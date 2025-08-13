import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { CONTACT_INFO } from '@/lib/constants';
import { useNavigate } from 'react-router-dom';


export function CricketHero3D() {
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationPhase, setAnimationPhase] = useState<'idle' | 'ball-approaching' | 'impact' | 'reset'>('idle');
  const navigate = useNavigate();

  useEffect(() => {
    const triggerAnimation = () => {
      setIsAnimating(true);
      setAnimationPhase('ball-approaching');
      setTimeout(() => setAnimationPhase('impact'), 1000);
      setTimeout(() => setAnimationPhase('reset'), 3000);
      setTimeout(() => {
        setAnimationPhase('idle');
        setIsAnimating(false);
      }, 4000);
    };
    const interval = setInterval(triggerAnimation, 10000);
    const initialTimeout = setTimeout(triggerAnimation, 2000);
    return () => {
      clearInterval(interval);
      clearTimeout(initialTimeout);
    };
  }, []);

  const handleManualTrigger = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setAnimationPhase('ball-approaching');
      setTimeout(() => setAnimationPhase('impact'), 1000);
      setTimeout(() => setAnimationPhase('reset'), 3000);
      setTimeout(() => {
        setAnimationPhase('idle');
        setIsAnimating(false);
      }, 4000);
    }
  };

  const handleBookNow = () => {
    navigate('/booking');
  };

  return (
    <section 
      id="home" 
      className="relative h-screen overflow-hidden bg-gradient-to-br from-deep-charcoal via-charcoal to-deep-navy"
      data-testid="cricket-hero-3d"
    >
      {/* Stadium Background with Fog Effects */}
      <div className="absolute inset-0">
        {/* Floodlights */}
        <div className="stadium-lights top-10 left-1/4" style={{ animationDelay: '0s' }} />
        <div className="stadium-lights top-10 right-1/4" style={{ animationDelay: '2s' }} />
        <div className="stadium-lights top-20 left-1/2 transform -translate-x-1/2" style={{ animationDelay: '1s' }} />
        
        {/* Fog Effects */}
        <div className="fog-effect bottom-20 left-0" style={{ animationDelay: '0s' }} />
        <div className="fog-effect bottom-16 right-0" style={{ animationDelay: '3s' }} />
        <div className="fog-effect bottom-24 left-1/3" style={{ animationDelay: '6s' }} />
      </div>

      {/* 3D Cricket Scene */}
      <div 
        className={`absolute inset-0 flex items-center justify-center ${
          animationPhase === 'impact' ? 'camera-shake-effect' : ''
        }`}
        onClick={handleManualTrigger}
        data-testid="cricket-scene"
      >
        <div className="relative w-full max-w-4xl mx-auto px-6">
          
          {/* Cricket Ball (SVG) */}
          <div
            className={`absolute transition-all duration-1000 ${
              animationPhase === 'ball-approaching'
                ? 'left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2'
                : animationPhase === 'impact'
                ? 'left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2 scale-110'
                : 'left-10 top-1/2 transform -translate-y-1/2'
            }`}
            style={{
              animation: animationPhase === 'ball-approaching'
                ? 'ball-speed-in 1s ease-out, ball-swing 1s ease-in-out'
                : undefined,
              zIndex: 10,
              width: 80,
              height: 80
            }}
            data-testid="cricket-ball"
          >
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <defs>
                <radialGradient id="cricketBallGradient" cx="50%" cy="50%" r="50%" fx="40%" fy="40%">
                  <stop offset="0%" stopColor="#ffb199" />
                  <stop offset="60%" stopColor="#B71C1C" />
                  <stop offset="100%" stopColor="#7a1010" />
                </radialGradient>
              </defs>
              <circle cx="40" cy="40" r="36" fill="url(#cricketBallGradient)" stroke="#fff" strokeWidth="2" />
              {/* Seams */}
              <path d="M20 30 Q40 40 60 50" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M22 38 Q40 48 58 58" stroke="#fff" strokeWidth="1.2" strokeDasharray="2 4" />
              <path d="M18 22 Q38 32 62 38" stroke="#fff" strokeWidth="1.2" strokeDasharray="2 4" />
            </svg>
            <style>{`
              @keyframes ball-swing {
                0% { transform: rotate(-20deg); }
                30% { transform: rotate(10deg); }
                60% { transform: rotate(-10deg); }
                100% { transform: rotate(0deg); }
              }
            `}</style>
          </div>

          {/* Wickets */}
          <div 
            className="absolute right-20 top-1/2 transform -translate-y-1/2 flex items-end"
            data-testid="wickets"
          >
            {/* Three stumps */}
            <div 
              className={`wicket-3d ${
                animationPhase === 'impact' || animationPhase === 'reset' 
                  ? 'transform rotate-12 translate-x-2' : ''
              }`}
              style={{ 
                transition: 'all 0.5s ease-out',
                animationDelay: animationPhase === 'impact' ? '0s' : undefined
              }}
            />
            <div 
              className={`wicket-3d ${
                animationPhase === 'impact' || animationPhase === 'reset' 
                  ? 'transform -rotate-6 translate-y-1' : ''
              }`}
              style={{ 
                transition: 'all 0.5s ease-out',
                animationDelay: animationPhase === 'impact' ? '0.1s' : undefined
              }}
            />
            <div 
              className={`wicket-3d ${
                animationPhase === 'impact' || animationPhase === 'reset' 
                  ? 'transform rotate-8 -translate-x-1' : ''
              }`}
              style={{ 
                transition: 'all 0.5s ease-out',
                animationDelay: animationPhase === 'impact' ? '0.2s' : undefined
              }}
            />
            
            {/* Bails */}
            <div 
              className={`bail-3d left-0 ${
                animationPhase === 'impact' || animationPhase === 'reset' 
                  ? 'transform -translate-y-8 rotate-45 translate-x-4' : ''
              }`}
              style={{ 
                transition: 'all 0.8s ease-out',
                animationDelay: animationPhase === 'impact' ? '0.3s' : undefined
              }}
            />
            <div 
              className={`bail-3d right-0 ${
                animationPhase === 'impact' || animationPhase === 'reset' 
                  ? 'transform -translate-y-6 -rotate-30 -translate-x-3' : ''
              }`}
              style={{ 
                transition: 'all 0.8s ease-out',
                animationDelay: animationPhase === 'impact' ? '0.4s' : undefined
              }}
            />
          </div>

          {/* Dust Particles */}
          {(animationPhase === 'impact' || animationPhase === 'reset') && (
            <div className="absolute right-16 top-1/2 transform -translate-y-1/2">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="dust-particle"
                  style={{
                    left: `${i * 5}px`,
                    top: `${i * 3}px`,
                    animationDelay: `${i * 0.1}s`
                  }}
                />
              ))}
            </div>
          )}

          {/* Batsman Silhouette */}
          <div className="absolute right-32 top-1/2 transform -translate-y-1/2 opacity-60">
            <div className="relative">
              <svg 
                width="60" 
                height="120" 
                viewBox="0 0 60 120" 
                fill="none"
                className="text-spotlight-glow opacity-80"
              >
                {/* Batsman silhouette */}
                <path 
                  d="M30 10 C35 10, 40 15, 40 20 C40 25, 35 30, 30 30 C25 30, 20 25, 20 20 C20 15, 25 10, 30 10 Z" 
                  fill="currentColor"
                />
                <path 
                  d="M30 30 L30 80 M20 45 L40 45 M30 80 L20 120 M30 80 L40 120" 
                  stroke="currentColor" 
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path 
                  d="M15 35 L35 25 L45 35" 
                  stroke="currentColor" 
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center px-6 max-w-6xl mx-auto mt-32">
          <div className="glassmorphism rounded-3xl p-8 md:p-12 mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-float" data-testid="hero-title">
              <span 
                className="text-cricket-ball-red drop-shadow-lg"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900 }}
              >
                SAY
              </span>
              <span 
                className="text-golden-light drop-shadow-lg ml-2"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900 }}
              >
                HOWZZAT
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-6 text-spotlight-glow font-semibold" data-testid="hero-subtitle">
              PREMIUM CRICKET ACADEMY & SPORTS ARENA
            </p>
            <p className="text-lg md:text-xl mb-8 text-gray-300" data-testid="hero-description">
              Professional Indoor Cricket • Bowling Machines • Expert Coaching • Football Academy
            </p>
            
            {/* Live Stats Ticker */}
            <div className="flex flex-wrap justify-center gap-6 mb-8" data-testid="stats-ticker">
              <div className="glassmorphism rounded-xl px-6 py-3 text-center" data-testid="stat-bookings">
                <div className="text-2xl font-bold text-golden-light">1,248+</div>
                <div className="text-sm text-gray-300">Bookings This Month</div>
              </div>
              <div className="glassmorphism rounded-xl px-6 py-3 text-center" data-testid="stat-facilities">
                <div className="text-2xl font-bold text-cricket-ball-red">5</div>
                <div className="text-sm text-gray-300">Cricket Nets Available</div>
              </div>
              <div className="glassmorphism rounded-xl px-6 py-3 text-center" data-testid="stat-rating">
                <div className="text-2xl font-bold text-golden-light">4.9★</div>
                <div className="text-sm text-gray-300">Customer Rating</div>
              </div>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center" data-testid="cta-buttons">
            <button
              onClick={handleBookNow}
              className="inline-flex items-center justify-center bg-gradient-to-r from-cricket-ball-red to-red-700 hover:from-red-700 hover:to-cricket-ball-red px-8 py-4 rounded-full text-deep-charcoal font-bold text-lg transition-all magnetic-btn shadow-2xl border border-golden-light/30 min-w-[240px] min-h-[56px]"
              data-testid="button-book-game"
              style={{ height: '56px', width: '240px' }}
            >
              <i className="fas fa-calendar mr-2"></i>BOOK YOUR GAME NOW
            </button>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-gradient-to-r from-golden-light to-yellow-400 hover:from-yellow-400 hover:to-golden-light px-8 py-4 rounded-full text-deep-charcoal font-bold text-lg transition-all magnetic-btn shadow-2xl border border-cricket-ball-red/30 min-w-[240px] min-h-[56px]"
              data-testid="button-whatsapp"
              style={{ height: '56px', width: '240px' }}
            >
              <i className="fab fa-whatsapp mr-2"></i>WhatsApp Now
            </a>
          </div>
        </div>
      </div>

      {/* Animation Hint */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
       
      </div>
    </section>
  );
}