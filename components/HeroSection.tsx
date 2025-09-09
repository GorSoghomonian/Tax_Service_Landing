'use client';

import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsVisible(true);
    
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToCalculator = () => {
    const element = document.getElementById('calculator');
    if (element) {
      const headerHeight = 64; // 16 * 4 = 64px
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex items-center bg-gradient-to-br from-blue-50 to-indigo-100 overflow-hidden z-0"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20professional%20office%20setting%20with%20clean%20minimal%20workspace%2C%20digital%20tax%20documents%20and%20charts%20floating%20in%20air%2C%20soft%20blue%20and%20white%20color%20scheme%2C%20professional%20business%20atmosphere%2C%20high-tech%20financial%20technology%20environment%2C%20clean%20geometric%20shapes%2C%20bright%20natural%20lighting%2C%20sophisticated%20corporate%20aesthetic%2C%20minimalist%20design%20elements%2C%20modern%20glass%20surfaces&width=1920&height=1080&seq=hero-bg-001&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        transform: mounted ? `translateY(${scrollY * 0.3}px)` : 'translateY(0px)'
      }}
    >
      <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px]"></div>
      
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`text-center lg:text-left space-y-8 transition-all duration-1000 z-20 ${
            mounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="space-y-6">
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight transition-all duration-1200 delay-200 ${
                mounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                Effortless Tax.
                <span className="text-blue-600 block">Accurate Compliance.</span>
              </h1>
              
              <p className={`text-xl sm:text-2xl text-gray-700 max-w-2xl leading-relaxed transition-all duration-1200 delay-400 ${
                mounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                Streamline your tax operations with automated compliance, real-time calculations, and transparent reporting across all jurisdictions.
              </p>
            </div>
            
            <div className={`pt-4 transition-all duration-1200 delay-600 ${
              mounted && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <button 
                onClick={scrollToCalculator}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer group"
              >
                Get Started
                <div className="w-5 h-5 inline-flex items-center justify-center ml-2 transition-transform duration-300 group-hover:translate-x-1">
                  <i className="ri-arrow-right-line"></i>
                </div>
              </button>
            </div>
          </div>
          
          <div className={`flex justify-center lg:justify-end transition-all duration-1200 delay-800 z-20 ${
            mounted && isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}>
            <div className="w-full max-w-lg transform hover:scale-105 transition-transform duration-500">
              <img 
                src="https://readdy.ai/api/search-image?query=Modern%203D%20illustration%20of%20digital%20tax%20calculation%20interface%2C%20floating%20financial%20charts%20and%20graphs%2C%20blue%20and%20white%20color%20scheme%2C%20clean%20professional%20design%2C%20isometric%20view%20of%20tax%20management%20dashboard%2C%20geometric%20shapes%2C%20modern%20business%20technology%20visualization%2C%20transparent%20glass%20elements%2C%20sophisticated%20financial%20analytics%20display&width=600&height=600&seq=hero-illus-001&orientation=squarish"
                alt="Tax Service Integration"
                className="w-full h-auto object-contain animate-pulse"
                style={{ animationDuration: '3s' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}