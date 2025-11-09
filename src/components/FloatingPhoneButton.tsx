import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const FloatingPhoneButton = () => {
  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919888454533"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 animate-pulse"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
      
      {/* Phone Button */}
      <a
        href="tel:+919888454533"
        className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110"
        aria-label="Call us now"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
};

export default FloatingPhoneButton;