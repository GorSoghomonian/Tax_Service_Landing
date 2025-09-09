
'use client';

import { useState, useEffect, useRef } from 'react';
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";



export default function ContactForm() {

    const [phone, setPhone] = useState("");
    const [selectedCountry, setSelectedCountry] = useState("am");

  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhoneChange = (value: string, country: any) => {
    if (country.countryCode !== selectedCountry) {
      setPhone(country.dialCode);
      setSelectedCountry(country.countryCode);
    } else {
      setPhone(value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
      setPhone('');
      setSelectedCountry('am');
    }, 3000);
  };

  const openCalendar = () => {
    setShowCalendar(true);
  };

  const closeCalendar = () => {
    setShowCalendar(false);
  };

  return (
    <section 
      id="contact-form" 
      className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50 relative"
      ref={sectionRef}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Get Started Today
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tell us about your business and we'll customize a tax solution for you
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {isSubmitted ? (
              <div className={`text-center space-y-6 transition-all duration-1000 ${
                isSubmitted ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <i className="ri-check-line text-3xl text-green-600"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Thank You!</h3>
                <p className="text-gray-600">
                  We've received your request and will contact you within 24 hours to discuss your tax automation needs.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} id="contact-form-main" className="space-y-6">
                <div className={`transition-all duration-1000 delay-200 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className={`transition-all duration-1000 delay-300 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
                    placeholder="Enter your email"
                  />
                </div>
                <div className={`transition-all duration-1000 delay-400 relative ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`} style={{ zIndex: 50 }}>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <div style={{ position: 'relative', zIndex: 50 }}>
                    <PhoneInput
                      country={selectedCountry}              
                      value={phone}               
                      onChange={handlePhoneChange}
                      inputStyle={{ 
                        width: "100%",
                        height: "48px",
                        fontSize: "14px",
                        border: "1px solid #d1d5db",
                        borderRadius: "8px",
                        paddingLeft: "58px",
                        zIndex: 50
                      }}
                    />
                  </div>
                </div>
                <div className={`transition-all duration-1000 delay-400 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Tell us about your tax needs
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={500}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none text-sm"
                    placeholder="Describe your current tax challenges and what you're looking for..."
                  ></textarea>
                  <div className="text-right text-xs text-gray-500 mt-1">
                    {formData.message.length}/500 characters
                  </div>
                </div>

                <div className={`pt-4 transition-all duration-1000 delay-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}>
                  <button
                    type="submit"
                    disabled={isSubmitting || formData.message.length > 500}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 disabled:transform-none disabled:cursor-not-allowed whitespace-nowrap cursor-pointer flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Request</span>
                        <i className="ri-send-plane-line"></i>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Schedule Meeting Section */}
          <div className={`space-y-6 transition-all duration-1000 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-xl">
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-calendar-check-line text-3xl text-white"></i>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">
                    Prefer to Talk?
                  </h3>
                  <p className="text-blue-100 text-lg">
                    Schedule a 30-minute consultation with our tax experts
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-blue-100">
                    <i className="ri-check-line text-xl text-white"></i>
                    <span>Free consultation session</span>
                  </div>
                  <div className="flex items-center space-x-3 text-blue-100">
                    <i className="ri-check-line text-xl text-white"></i>
                    <span>Personalized tax strategy</span>
                  </div>
                  <div className="flex items-center space-x-3 text-blue-100">
                    <i className="ri-check-line text-xl text-white"></i>
                    <span>Custom pricing discussion</span>
                  </div>
                </div>

                <button
                  onClick={openCalendar}
                  className="w-full bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 whitespace-nowrap cursor-pointer flex items-center justify-center space-x-2 group relative overflow-hidden"
                  style={{
                    animation: 'pulse 2s ease-in-out infinite'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.animation = 'none';
                    e.currentTarget.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.animation = 'pulse 2s ease-in-out infinite';
                    e.currentTarget.style.boxShadow = '';
                  }}
                >
                  <span>Schedule a Meeting</span>
                  <i className="ri-calendar-line transition-transform duration-300 group-hover:scale-110"></i>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </button>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="text-center space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">
                  What to Expect
                </h4>
                <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                  <div className="text-center space-y-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                      <i className="ri-time-line text-blue-600"></i>
                    </div>
                    <span>30 minutes</span>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                      <i className="ri-video-line text-blue-600"></i>
                    </div>
                    <span>Video call</span>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                      <i className="ri-file-text-line text-blue-600"></i>
                    </div>
                    <span>Free quote</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar Modal */}
      {showCalendar && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900">Schedule Your Meeting</h3>
              <button
                onClick={closeCalendar}
                className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                <i className="ri-close-line text-xl text-gray-600"></i>
              </button>
            </div>
            <div className="p-6">
              <div className="bg-gray-50 rounded-lg p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-calendar-2-line text-3xl text-blue-600"></i>
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">
                  Calendar Integration Ready
                </h4>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Replace this placeholder with your preferred calendar booking system:
                </p>
                <div className="space-y-3 text-sm text-gray-500 max-w-lg mx-auto">
                  <div className="flex items-center justify-center space-x-2">
                    <i className="ri-arrow-right-s-line text-blue-600"></i>
                    <span>Calendly: Embed your Calendly widget iframe</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <i className="ri-arrow-right-s-line text-blue-600"></i>
                    <span>Google Calendar: Use Google Calendar appointment slots</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <i className="ri-arrow-right-s-line text-blue-600"></i>
                    <span>HubSpot Meetings: Embed HubSpot meeting scheduler</span>
                  </div>
                </div>
                <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Example Calendly Integration:</strong><br/>
                    {`<iframe src="https://calendly.com/your-link" width="100%" height="600"></iframe>`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.02);
          }
        }
        
        /* Принудительное исправление z-index для PhoneInput dropdown */
        .react-tel-input {
          position: relative !important;
          z-index: 50 !important;
        }
        
        /* Когда модальное окно открыто, понижаем z-index PhoneInput */
        [data-modal-open="true"] .react-tel-input {
          z-index: 30 !important;
        }
        
        [data-modal-open="true"] .react-tel-input .flag-dropdown {
          z-index: 31 !important;
        }
        
        [data-modal-open="true"] .react-tel-input .selected-flag {
          z-index: 32 !important;
        }
        
        [data-modal-open="true"] .react-tel-input .country-list {
          z-index: 35 !important;
        }
        
        .react-tel-input .form-control {
          height: 48px !important;
          border-radius: 8px !important;
          padding-left: 58px !important;
          border: 1px solid #d1d5db !important;
        }
        
        .react-tel-input .flag-dropdown {
          position: absolute !important;
          z-index: 51 !important;
          height: 48px !important;
          width: 56px !important;
          border: 1px solid #d1d5db !important;
          border-right: 1px solid #d1d5db !important;
          border-radius: 8px 0 0 8px !important;
          background-color: white !important;
          top: 0 !important;
          left: 0 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        
        .react-tel-input .selected-flag {
          width: 100% !important;
          height: 100% !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 0 8px !important;
          z-index: 52 !important;
        }
        
        .react-tel-input .selected-flag:hover {
          background-color: #f8fafc !important;
        }
        
        .react-tel-input .country-list {
          position: absolute !important;
          z-index: 999999 !important;
          background: white !important;
          border: 1px solid #d1d5db !important;
          border-radius: 8px !important;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
          max-height: 200px !important;
          overflow-y: auto !important;
          top: 100% !important;
          left: 0 !important;
          right: 0 !important;
          min-width: 100% !important;
        }
        
        .react-tel-input .country-list .country {
          padding: 8px 12px !important;
          border-bottom: 1px solid #f3f4f6 !important;
          background: white !important;
          z-index: 999999 !important;
        }
        
        .react-tel-input .country-list .country:hover {
          background-color: #f8fafc !important;
          z-index: 999999 !important;
        }
        
        .react-tel-input .country-list .country.highlight {
          background-color: #dbeafe !important;
          z-index: 999999 !important;
        }
        
        /* Убедимся что textarea не перекрывает dropdown */
        textarea {
          position: relative !important;
          z-index: 1 !important;
        }
        
        /* Дополнительные стили для лучшего отображения */
        .react-tel-input .selected-flag {
          z-index: 52 !important;
        }
        
        .react-tel-input .selected-flag:hover {
          z-index: 52 !important;
        }
      `}</style>
    </section>
  );
}
