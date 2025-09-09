'use client';

import { useEffect, useState, useRef, useCallback } from 'react';

export default function CTASection() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const scrollToContactForm = () => {
    const element = document.getElementById('contact-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      const fallback = document.querySelector('footer') || document.querySelector('[id*="contact"]');
      if (fallback) {
        fallback.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleScroll = useCallback(() => {
    if (typeof window !== 'undefined') {
      if (!isMobile) {
        setScrollY(window.scrollY);
      } else {
        setScrollY(0);
      }
    }
  }, [isMobile]);

  const handleResize = useCallback(() => {
    if (typeof window !== 'undefined') {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) {
        setScrollY(0);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    handleResize();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }


    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [handleScroll, handleResize]);

  return (
    <section 
      id="contact" 
      className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 relative overflow-hidden"
      ref={sectionRef}
      style={{
        transform: isMobile ? 'none' : `translateY(${scrollY * 0.05}px)`
      }}
    >
      <div className="absolute inset-0 opacity-20">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(147, 51, 234, 0.3) 0%, transparent 50%)',
            animation: 'pulse 4s ease-in-out infinite alternate'
          }}
        ></div>
      </div>

      <div className="relative max-w-4xl mx-auto pb-8 sm:pb-16 lg:pb-20 px-4 sm:px-6 lg:px-8 text-center">
        <div className={`space-y-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="space-y-6">
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight transition-all duration-1200 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              Ready to simplify your taxes?
            </h2>
            
            <p className={`text-lg sm:text-xl lg:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed transition-all duration-1200 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              Join thousands of businesses automating their tax compliance with our intelligent platform
            </p>
          </div>

          <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 transition-all duration-1200 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
          
            <button 
              onClick={scrollToContactForm}
              className="w-full sm:w-auto bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 cursor-pointer group min-w-[200px]"
            >
              Contact Sales
              <div className="w-5 h-5 inline-flex items-center justify-center ml-2 transition-transform duration-300 group-hover:translate-x-1">
                <i className="ri-phone-line"></i>
              </div>
            </button>
          </div>

          <div className={`pt-8 transition-all duration-1200 delay-800 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 text-gray-400">
              <div className="flex items-center space-x-2 transition-all duration-300 hover:text-white">
                <i className="ri-shield-check-line text-lg sm:text-xl"></i>
                <span className="text-sm">Secure & Compliant</span>
              </div>
              <div className="flex items-center space-x-2 transition-all duration-300 hover:text-white">
                <i className="ri-time-line text-lg sm:text-xl"></i>
                <span className="text-sm">24/7 Support</span>
              </div>
              <div className="flex items-center space-x-2 transition-all duration-300 hover:text-white">
                <i className="ri-rocket-line text-lg sm:text-xl"></i>
                <span className="text-sm">Quick Setup</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
