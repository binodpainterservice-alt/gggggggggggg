import React from 'react';
import { Paintbrush, Home, TreePine, Wrench, Droplets, Palette, Phone, CheckCircle, Star, Mail, MapPin, Facebook, Instagram, Twitter, Clock } from 'lucide-react';
import FloatingPhoneButton from './FloatingPhoneButton';
import Footer from './Footer';

const ServicesPage = () => {
  const services = [
    {
      id: 'interior-painting',
      icon: <Paintbrush className="w-16 h-16 text-emerald-600" />,
      title: 'Interior Painting',
      description: 'Transform your indoor spaces with our expert interior painting services using premium quality paints.',
      features: ['Color consultation', 'Surface preparation', 'Premium paints', 'Clean finish'],
      image: '/WhatsApp Image 2025-10-26 at 17.35.26_1099d38c.jpg',
    },
    {
      id: 'exterior-painting',
      icon: <Home className="w-16 h-16 text-emerald-600" />,
      title: 'Exterior Painting',
      description: 'Protect and beautify your home\'s exterior with weather-resistant paints and professional techniques.',
      features: ['Weather protection', 'Durable materials', 'Professional finish', 'Long-lasting results'],
      image: '/WhatsApp Image 2025-10-26 at 17.35.26_f28429bb.jpg',
    },
    {
      id: 'wood-painting',
      icon: <TreePine className="w-16 h-16 text-emerald-600" />,
      title: 'Wood Painting',
      description: 'Specialized wood painting services to enhance and protect wooden surfaces in your home.',
      features: ['Wood treatment', 'Stain protection', 'Natural finish', 'Preservation coating'],
      image: '/WhatsApp Image 2025-10-26 at 17.35.20_dee54762.jpg',
    },
    {
      id: 'metal-painting',
      icon: <Wrench className="w-16 h-16 text-emerald-600" />,
      title: 'Metal Painting',
      description: 'Professional metal painting services with anti-rust treatments and durable coatings.',
      features: ['Rust prevention', 'Anti-corrosion coating', 'Industrial grade paints', 'Long-term protection'],
      image: '/WhatsApp Image 2025-10-26 at 17.35.25_da31c3ea.jpg',
    },
    {
      id: 'waterproofing',
      icon: <Droplets className="w-16 h-16 text-emerald-600" />,
      title: 'Waterproofing',
      description: 'Comprehensive waterproofing solutions to protect your property from water damage and leakage.',
      features: ['Leak detection', 'Moisture barrier', 'Basement waterproofing', 'Roof protection'],
      image: '/WhatsApp Image 2025-10-26 at 17.35.26_d85cb42f.jpg',
    },
    {
      id: 'texture-services',
      icon: <Palette className="w-16 h-16 text-emerald-600" />,
      title: 'Texture Services',
      description: 'Creative texture painting and wall finishing services to add character to your spaces.',
      features: ['Custom textures', 'Decorative finishes', 'Wall art', 'Specialty coatings'],
      image: '/WhatsApp Image 2025-10-26 at 17.35.26_f28429bb.jpg',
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
            <img
              src="/image copy.png"
              alt="Paint Perfect Painting Services"
              className="h-12 w-auto"
            />

            <nav className="hidden lg:flex items-center space-x-8">
              <a href="/" className="text-gray-700 hover:text-emerald-600 transition-colors">Home</a>
              <a href="/about" className="text-gray-700 hover:text-emerald-600 transition-colors">About Us</a>
              <a href="/services" className="text-emerald-600 font-medium">Our Services</a>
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

      {/* Hero Section */}
      <div className="bg-emerald-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-emerald-100">Professional Painting & Waterproofing Solutions</p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-16">
          {services.map((service, index) => (
            <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="flex items-center space-x-4 mb-6">
                  {service.icon}
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">{service.title}</h2>
                </div>
                
                <p className="text-lg text-gray-700 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="space-y-3">
                  <h3 className="font-bold text-lg text-gray-900">What's Included:</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="pt-4">
                  <a
                    href="tel:+9198884-54533"
                    className="inline-block bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    Get Quote
                  </a>
                </div>
              </div>

              <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="font-bold text-gray-900">Premium Service</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-20 bg-gray-50 rounded-2xl p-8 lg:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Service <span className="text-emerald-600">Process</span>
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              We follow a systematic approach to ensure every project meets our high standards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Free Consultation</h3>
              <p className="text-gray-600 text-sm">We visit your property to assess requirements and provide expert recommendations</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Detailed Quote</h3>
              <p className="text-gray-600 text-sm">Transparent pricing with detailed breakdown of materials and labor costs</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Professional Work</h3>
              <p className="text-gray-600 text-sm">Expert execution with premium materials and attention to detail</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Quality Assurance</h3>
              <p className="text-gray-600 text-sm">Final inspection and cleanup with satisfaction guarantee</p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-20 bg-emerald-600 rounded-2xl p-8 lg:p-12 text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-emerald-100 text-lg mb-8">
            Contact us today for a free consultation and quote. Let's transform your space together.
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

export default ServicesPage;