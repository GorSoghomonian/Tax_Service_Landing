
'use client';

import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const socialLinks = [
    { name: 'Twitter', icon: 'ri-twitter-line', href: '#' },
    { name: 'LinkedIn', icon: 'ri-linkedin-line', href: '#' },
    { name: 'GitHub', icon: 'ri-github-line', href: '#' },
    { name: 'Facebook', icon: 'ri-facebook-line', href: '#' }
  ];

  const footerLinks = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Contact', href: '#' },
    { name: 'Support', href: '#' }
  ];

  return (
    <footer className="bg-gray-900 text-white py-12" ref={footerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className={`text-center md:text-left transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="text-2xl font-bold font-['Pacifico'] text-blue-400 mb-2">
              <Image
                src="/images/logo.png"
                alt="Logo"
                width={180}
                height={110}
              />
            </div>
            <p className="text-gray-400 text-sm max-w-xs">
              Streamlining tax operations with automated compliance and intelligent reporting.
            </p>
          </div>

          <div className={`text-center transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="flex flex-wrap justify-center gap-6">
              {footerLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-gray-400 hover:text-white text-sm transition-all duration-300 hover:-translate-y-1 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{
                    transitionDelay: `${300 + index * 100}ms`
                  }}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className={`text-center md:text-right transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="flex justify-center md:justify-end space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.href}
                  className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 ${
                    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                  style={{
                    transitionDelay: `${600 + index * 100}ms`
                  }}
                >
                  <i className={`${social.icon} text-lg`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={`border-t border-gray-800 mt-8 pt-8 text-center transition-all duration-1000 delay-800 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <p className="text-gray-400 text-sm">
            © 2024 Tax Service Integration. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
