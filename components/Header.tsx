'use client';

import { useState, useEffect } from 'react';
import SignInModal from './SignInModal';
import { FC } from "react";
import Image from 'next/image';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  const handleNavClick = (itemId: string) => {
    if (itemId === 'log-in') {
      setIsSignInOpen(true); 
      setIsMenuOpen(false); 
    } else {
      scrollToSection(itemId); 
    }
  };


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 64; // 16 * 4 = 64px
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Calculator', id: 'calculator' },
    { label: 'Features', id: 'features' },
    { label: 'Stats', id: 'stats' },
    { label: 'Contact', id: 'contact-form' },
    { label: 'Log In', id: 'log-in' }
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 bg-white/95 backdrop-blur-md shadow-lg`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <button
                onClick={() => scrollToSection('home')}
                className={`text-2xl font-bold font-['Pacifico'] transition-colors duration-300 cursor-pointer text-gray-900`}
              >
                <Image
                  src="/images/logo.png"
                  alt="Logo"
                  width={160}
                  height={110}
                  style={{ marginTop: '12px' }}
                />
              </button>
            </div>

            <nav className="hidden md:flex space-x-8 items-center">
              {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-medium transition-all duration-300 hover:scale-105 cursor-pointer ${
                  item.id === 'log-in' 
                    ? 'bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {item.label}
              </button>
            ))}
            </nav>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden w-6 h-6 flex items-center justify-center transition-colors duration-300 cursor-pointer text-gray-900`}
            >
              <i className={`text-xl transition-transform duration-300 ${
                isMenuOpen ? 'ri-close-line rotate-180' : 'ri-menu-line'
              }`}></i>
            </button>
          </div>
        </div>

        <div className={`md:hidden bg-white shadow-lg transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-90 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <nav className="px-4 py-4 space-y-2">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 font-medium transition-all duration-300 transform hover:translate-x-2 cursor-pointer rounded-lg ${
                  item.id === 'sign-in'
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                } ${
                  isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>
      
      <div className="h-16"></div>

<SignInModal open={isSignInOpen} onOpenChange={setIsSignInOpen} />
    </>
  );
  {/* Модалка Sign In */}

}