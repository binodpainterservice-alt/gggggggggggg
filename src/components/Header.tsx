import React from 'react';
import { Phone } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="bg-emerald-600 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <span>Service Available in Kharar | Mohali | Chandigarh | Panchkula | Zirakpur</span>
            <div className="hidden md:flex items-center space-x-2">
              <Phone size={16} />
              <span>+9198884-54533</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <img
              src="/image copy.png"
              alt="Binod House Painting"
              className="h-12 w-auto"
            />
            <span className="text-xl font-bold text-gray-900">Binod House Painting</span>
          </div>

          <nav className="hidden lg:flex items-center space-x-8">
            <a href="/" className="text-gray-700 hover:text-emerald-600 transition-colors">Home</a>
            <a href="/about" className="text-gray-700 hover:text-emerald-600 transition-colors">About Us</a>
            <a href="/services" className="text-gray-700 hover:text-emerald-600 transition-colors">Our Services</a>
            <a href="/gallery" className="text-gray-700 hover:text-emerald-600 transition-colors">Gallery</a>
            <a href="/contact" className="text-gray-700 hover:text-emerald-600 transition-colors">Contact</a>
          </nav>

          <div className="hidden lg:block">
            <a
              href="tel:+9198884-54533"
              className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors"
            >
              +9198884-54533
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;