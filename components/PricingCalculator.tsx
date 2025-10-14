'use client';

import { useState, useEffect, useRef } from 'react';

export default function PricingCalculator() {
  const [turnover, setTurnover] = useState(1000000);
  const [isVisible, setIsVisible] = useState(false);
  const [animatedFee, setAnimatedFee] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const getPlanDetails = (turnover: number) => {
    if (turnover <= 5000) {
      return {
        name: 'Starter',
        rate: null,
        fee: 10000,
        isEnterprise: false
      };
    } else if (turnover > 5000 && turnover <= 10000) {
      return {
        name: 'Pro',
        rate: null,
        fee: 45000,
        isEnterprise: false
      };
    } else if (turnover > 10000) {
      return {
        name: 'Max',
        rate: null,
        fee: 0,
        isEnterprise: true 
      };
    }
  };

  const planDetails = getPlanDetails(turnover) ?? { name: '', rate: null, fee: 0, isEnterprise: false };

  useEffect(() => {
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

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!planDetails.isEnterprise) {
      const duration = 800;
      const start = animatedFee;
      const end = planDetails.fee;
      const startTime = Date.now();

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        
        setAnimatedFee(Math.round(start + (end - start) * easeOutQuart));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [turnover, planDetails.fee, animatedFee, planDetails.isEnterprise]);

  const scrollToContactForm = () => {
    const element = document.getElementById('contact-form');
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
    <section id="calculator" className="py-20 bg-white overflow-hidden relative z-10" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 relative z-20">
            Estimate Your Monthly Tax Service Fee
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto relative z-20">
            Adjust your monthly turnover to see transparent pricing
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative z-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`space-y-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
              <div>
                <label className="block text-lg font-semibold text-gray-700 mb-4">
                  Monthly Reciepts
                </label>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="11000"
                    step="100"
                    value={turnover}
                    onChange={(e) => setTurnover(Number(e.target.value))}
                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider transition-all duration-300 hover:h-4"
                    style={{
                      background: `linear-gradient(to right, #3B82F6 0%, #3B82F6 ${(turnover / 11000) * 100}%, #E5E7EB ${(turnover / 11000) * 100}%, #E5E7EB 100%)`
                    }}
                  />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>0</span>
                    <span>10,000+</span>
                  </div>
                </div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-blue-600 mb-2 transition-all duration-300">
                  {turnover <= 5000
                    ? '5,000 reciepts'
                    : turnover > 5000 && turnover <= 10000
                      ? '5,001-10,000 reciepts'
                      : '10,000+ reciepts'}
                </div>
                <div className="text-gray-600">Selected number of reciepts</div>
              </div>
            </div>
            <div className={`bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100 transition-all duration-1000 delay-400 transform hover:scale-105 hover:shadow-xl ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 mb-2 transition-all duration-500">
                    {planDetails.name} Plan
                  </div>
                  {!planDetails.isEnterprise && (
                    <div className="text-lg text-gray-600 transition-all duration-500">
                      {turnover <= 5000
                        ? '5,000 reciepts'
                        : turnover > 5000 && turnover <= 10000
                          ? '5,001-10,000 reciepts'
                          : '10,000+ reciepts'}
                    </div>
                  )}
                  {planDetails.isEnterprise && (
                    <div className="text-lg text-gray-600 transition-all duration-500">
                      10,000+ reciepts
                    </div>
                  )}
                </div>
                <div className="border-t border-blue-200 pt-6">
                  {planDetails.isEnterprise ? (
                    <div className="text-center space-y-4">
                      <div className="text-3xl font-bold text-blue-600 animate-pulse">
                        Custom Pricing
                      </div>
                      <div className="text-gray-600 mb-6">
                        For high-volume businesses with specialized needs
                      </div>
                      <button 
                        onClick={scrollToContactForm}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 whitespace-nowrap cursor-pointer"
                      >
                        Talk to Sales
                      </button>
                    </div>
                  ) : (
                    <div className="text-center space-y-4">
                      <div className="text-4xl font-bold text-blue-600 transition-all duration-300">
                        {formatNumber(animatedFee)} AMD
                      </div>
                      <div className="text-gray-600">Monthly service fee</div>
                      <div className="pt-4">
                        <button 
                          onClick={scrollToContactForm}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 whitespace-nowrap cursor-pointer"
                        >
                          Get Started
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}