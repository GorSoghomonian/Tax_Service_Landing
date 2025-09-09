'use client';

import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import PricingCalculator from '../components/PricingCalculator';
import FeaturesSection from '../components/FeaturesSection';
import StatsSection from '../components/StatsSection';
import CTASection from '../components/CTASection';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <PricingCalculator />
      <FeaturesSection />
      <StatsSection />
      <CTASection />
      <ContactForm />
      <Footer />
    </div>
  );
}