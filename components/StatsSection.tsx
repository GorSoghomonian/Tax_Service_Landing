'use client';

import { useEffect, useState, useRef } from 'react';

export default function StatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedNumbers, setAnimatedNumbers] = useState([0, 0, 0]);
  const sectionRef = useRef<HTMLElement>(null);

  const stats = [
    {
      number: '20+',
      targetNumber: 20,
      label: 'Jurisdictions Supported',
      icon: 'ri-global-line'
    },
    {
      number: '€5M+',
      targetNumber: 5,
      label: 'Taxes Calculated Monthly',
      icon: 'ri-calculator-line',
      prefix: '€',
      suffix: 'M+'
    },
    {
      number: '99.99%',
      targetNumber: 99.99,
      label: 'Accuracy Rate',
      icon: 'ri-check-double-line',
      suffix: '%'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          animateNumbers();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateNumbers = () => {
    stats.forEach((stat, index) => {
      const duration = 2000;
      const startTime = Date.now();
      const startValue = 0;
      const endValue = stat.targetNumber;

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        
        const currentValue = startValue + (endValue - startValue) * easeOutQuart;
        
        setAnimatedNumbers(prev => {
          const newNumbers = [...prev];
          newNumbers[index] = currentValue;
          return newNumbers;
        });

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      setTimeout(() => {
        requestAnimationFrame(animate);
      }, index * 200);
    });
  };

  const formatNumber = (value: number, index: number) => {
    const stat = stats[index];
    let formattedValue;
    
    if (index === 0) {
      formattedValue = Math.round(value).toString() + '+';
    } else if (index === 1) {
      formattedValue = '€' + Math.round(value).toString() + 'M+';
    } else {
      formattedValue = value.toFixed(2) + '%';
    }
    
    return formattedValue;
  };

  return (
    <section 
      id="stats" 
      className="py-20 bg-blue-600 relative overflow-hidden z-10"
      ref={sectionRef}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-600 opacity-90"></div>
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-blue-600 opacity-20"
             style={{
               backgroundImage: 'radial-gradient(circle at 25% 25%, white 1px, transparent 1px)',
               backgroundSize: '30px 30px',
               animation: 'float 20s ease-in-out infinite'
             }}></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 relative z-30">
            Trusted Performance
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto relative z-30">
            Numbers that speak to our commitment to excellence
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative z-30">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 transition-all duration-1000 transform hover:scale-105 hover:bg-white/20 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${index * 200}ms`
              }}
            >
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-300 hover:bg-white/30 hover:rotate-12">
                <i className={`${stat.icon} text-3xl text-white transition-transform duration-300 hover:scale-110`}></i>
              </div>
              
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2 transition-all duration-300">
                {isVisible ? formatNumber(animatedNumbers[index], index) : '0'}
              </div>
              
              <div className="text-xl text-blue-100 transition-colors duration-300 hover:text-white">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(5px) rotate(-1deg); }
        }
      `}</style>
    </section>
  );
}