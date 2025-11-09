import React from 'react';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img
                src="/image copy.png"
                alt="Binod House Painting"
                className="h-12 w-auto"
              />
              <span className="text-xl font-bold text-white">Binod House Painting</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your trusted partner for quality painting services in Mohali and surrounding areas. 
              We transform spaces with excellence and professionalism.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-300 hover:text-white transition-colors text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Our Services
                </a>
              </li>
              <li>
                <a href="/gallery" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Gallery
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="/services" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Interior Painting
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Exterior Painting
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Wood Painting
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Metal Painting
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Waterproofing
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-300 hover:text-white transition-colors text-sm">
                  Texture Services
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 text-sm">Call Us</p>
                  <a href="tel:+9198884-54533" className="text-white hover:text-emerald-400 transition-colors text-sm font-medium">
                    +91 98884-54533
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 text-sm">Email Us</p>
                  <a href="mailto:binodpainterservice@gmail.com" className="text-white hover:text-emerald-400 transition-colors text-sm font-medium">
                    binodpainterservice@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 text-sm">Visit Us</p>
                  <p className="text-white text-sm">
                    U.S House, #2566,<br />
                    Sector-69, Mohali
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 text-sm">Working Hours</p>
                  <p className="text-white text-sm">
                    Mon - Sat: 9:00 AM - 6:00 PM<br />
                    Sunday: By Appointment
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service Areas */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="text-center mb-6">
            <h3 className="text-lg font-bold text-white mb-4">Service Areas</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm">Mohali</span>
              <span className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm">Kharar</span>
              <span className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm">Chandigarh</span>
              <span className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm">Panchkula</span>
              <span className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm">Zirakpur</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-gray-800 py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-2 md:mb-0">
              © 2025 Binod House Painting. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;