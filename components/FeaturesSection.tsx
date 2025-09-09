'use client';

import { useState, useEffect, useRef } from 'react';

export default function FeaturesSection() {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const features = [
    {
      title: 'Real-Time Sync Across Products',
      description: 'Automatic updates keep your catalog tax-compliant across all jurisdictions and product categories.',
      icon: 'ri-refresh-line',
      image: 'https://readdy.ai/api/search-image?query=Modern%20digital%20interface%20showing%20real-time%20synchronization%20of%20tax%20data%20across%20multiple%20devices%20and%20platforms%2C%20blue%20and%20white%20color%20scheme%2C%20clean%20professional%20design%2C%20floating%20data%20streams%2C%20synchronized%20network%20connections%2C%20modern%20business%20technology%20visualization%2C%20professional%20office%20environment&width=400&height=300&seq=feature-sync-001&orientation=landscape'
    },
    {
      title: 'Transparent Billing & Reporting',
      description: 'Every invoice shows a clear tax breakdown with detailed compliance reports and audit trails.',
      icon: 'ri-file-chart-line',
      image: 'https://readdy.ai/api/search-image?query=Professional%20financial%20dashboard%20displaying%20transparent%20billing%20reports%20and%20tax%20breakdowns%2C%20clean%20modern%20interface%20design%2C%20charts%20and%20graphs%2C%20blue%20and%20white%20color%20scheme%2C%20detailed%20invoice%20layouts%2C%20professional%20accounting%20visualization%2C%20modern%20office%20setting&width=400&height=300&seq=feature-billing-001&orientation=landscape'
    },
    {
      title: 'Compliance & Automation',
      description: 'Stay aligned with tax laws thanks to automated updates and intelligent compliance monitoring.',
      icon: 'ri-shield-check-line',
      image: 'https://readdy.ai/api/search-image?query=Modern%20compliance%20automation%20system%20interface%2C%20shield%20icons%20and%20checkmarks%2C%20automated%20workflow%20visualization%2C%20blue%20and%20white%20professional%20design%2C%20legal%20compliance%20technology%2C%20modern%20office%20environment%2C%20clean%20geometric%20shapes%2C%20sophisticated%20business%20tools&width=400&height=300&seq=feature-compliance-001&orientation=landscape'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleCardInteraction = (index: number) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <section 
      id="features" 
      className="py-20 bg-gray-50 overflow-hidden relative z-10"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 relative z-20">
            Key Benefits
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto relative z-20">
            Powerful features designed to streamline your tax operations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-500 cursor-pointer group relative z-30 ${
                expandedCard === index ? 'shadow-2xl scale-105 -translate-y-2' : 'hover:shadow-xl hover:-translate-y-1'
              } ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${index * 200}ms`
              }}
              onClick={() => handleCardInteraction(index)}
              onMouseEnter={() => handleCardInteraction(index)}
              onMouseLeave={() => setExpandedCard(null)}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 transition-all duration-300 group-hover:bg-blue-200 group-hover:rotate-12">
                    <i className={`${feature.icon} text-2xl text-blue-600 transition-transform duration-300 group-hover:scale-110`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">
                    {feature.title}
                  </h3>
                </div>
                
                <p className="text-gray-600 leading-relaxed transition-colors duration-300 group-hover:text-gray-700">
                  {feature.description}
                </p>

                <div className={`mt-4 pt-4 border-t border-gray-100 transition-all duration-300 overflow-hidden ${
                  expandedCard === index ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <button className="text-blue-600 hover:text-blue-700 font-semibold transition-all duration-300 transform hover:translate-x-1 whitespace-nowrap cursor-pointer group">
                    Learn More
                    <div className="w-4 h-4 inline-flex items-center justify-center ml-1 transition-transform duration-300 group-hover:translate-x-1">
                      <i className="ri-arrow-right-line"></i>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}