import React, { useState } from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Clock } from 'lucide-react';
import FloatingPhoneButton from './FloatingPhoneButton';
import Footer from './Footer';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: 'Mohali',
    email: '',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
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
              <a href="/contact" className="text-emerald-600 font-medium">Contact</a>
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

      {/* Hero Section */}
      <div className="bg-emerald-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-emerald-100">Get in Touch for Your Painting Project</p>
        </div>
      </div>

      {/* Contact Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Let's Get in Touch
              </h2>
              <p className="text-lg text-gray-700">
                Ready to transform your space? Contact us today for a free consultation and quote.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2 text-gray-900">Contact Us</h3>
                  <p className="text-gray-700">+9198884-54533, +9198884-54533</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2 text-gray-900">Email Address</h3>
                  <p className="text-gray-700">binodpainterservice@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2 text-gray-900">Address</h3>
                  <p className="text-gray-700">U.S House, #2566, Sector-69, Mohali</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="bg-gray-50 rounded-2xl shadow-lg p-8">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-emerald-600 mb-2">Send us a Message</h3>
              <p className="text-gray-700">Get your house painted with India's most trusted brand</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone No"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                  required
                />
              </div>

              <select
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
              >
                <option value="Kharar">Kharar</option>
                <option value="Mohali">Mohali</option>
                <option value="Chandigarh">Chandigarh</option>
                <option value="Panchkula">Panchkula</option>
                <option value="Zirakpur">Zirakpur</option>
              </select>

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                required
              />

              <textarea
                name="message"
                placeholder="Message"
                rows={4}
                value={formData.message}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors resize-none"
                required
              ></textarea>

              <button
                type="submit"
                className="w-full bg-emerald-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-emerald-700 transition-colors shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Service Areas */}
        <div className="mt-20 bg-emerald-600 rounded-2xl p-8 lg:p-12 text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Service Areas
          </h2>
          <p className="text-emerald-100 text-lg mb-8">
            We proudly serve the following areas with our professional painting services:
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <span className="font-semibold">Mohali</span>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <span className="font-semibold">Kharar</span>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <span className="font-semibold">Chandigarh</span>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <span className="font-semibold">Panchkula</span>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <span className="font-semibold">Zirakpur</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
      <FloatingPhoneButton />
    </div>
  );
};

export default ContactPage;