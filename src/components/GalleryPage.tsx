import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Clock } from 'lucide-react';
import FloatingPhoneButton from './FloatingPhoneButton';
import Footer from './Footer';

const GalleryPage = () => {
  const galleryImages = [
    {
      src: '/WhatsApp Image 2025-10-26 at 17.35.26_1099d38c.jpg',
      alt: 'Professional interior painting with elegant white finish and modern lighting',
      category: 'Interior Painting',
    },
    {
      src: '/WhatsApp Image 2025-10-26 at 17.35.20_dee54762.jpg',
      alt: 'Custom wood furniture painting and restoration work',
      category: 'Wood Painting',
    },
    {
      src: '/WhatsApp Image 2025-10-26 at 17.35.26_f28429bb.jpg',
      alt: 'Premium texture wall finishes and decorative painting',
      category: 'Texture Services',
    },
    {
      src: '/WhatsApp Image 2025-10-26 at 17.35.25_da31c3ea.jpg',
      alt: 'Silk plaster wall covering samples and texture options',
      category: 'Texture Services',
    },
    {
      src: '/WhatsApp Image 2025-10-26 at 17.35.26_d85cb42f.jpg',
      alt: 'Modern interior design with marble flooring and premium finishes',
      category: 'Interior Painting',
    },
  ];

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
              <a href="/gallery" className="text-emerald-600 font-medium">Gallery</a>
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

      {/* Hero Section */}
      <div className="bg-emerald-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">Our Gallery</h1>
          <p className="text-xl text-emerald-100">Showcasing Our Best Work & Transformations</p>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-emerald-600 bg-opacity-0 group-hover:bg-opacity-80 transition-all duration-300 flex items-center justify-center">
                <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-bold text-lg mb-2">{image.category}</h3>
                  <p className="text-sm">{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-20 bg-emerald-600 rounded-2xl p-8 lg:p-12 text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Like What You See?
          </h2>
          <p className="text-emerald-100 text-lg mb-8">
            Let us transform your space with the same quality and attention to detail.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+9198884-54533"
              className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              +9198884-54533
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
      <FloatingPhoneButton />
    </div>
  );
};

export default GalleryPage;