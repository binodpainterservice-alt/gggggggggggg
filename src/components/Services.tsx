import React from 'react';
import { Paintbrush, Home, TreePine, Wrench, Droplets, Palette } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Paintbrush className="w-12 h-12 text-emerald-600" />,
      title: 'Interior Painting',
      description: 'Transform your indoor spaces with premium quality paints and expert craftsmanship.',
    },
    {
      icon: <Home className="w-12 h-12 text-emerald-600" />,
      title: 'Exterior Painting',
      description: 'Protect and beautify your home\'s exterior with weather-resistant solutions.',
    },
    {
      icon: <TreePine className="w-12 h-12 text-emerald-600" />,
      title: 'Wood Painting',
      description: 'Specialized wood treatment and painting to enhance and preserve wooden surfaces.',
    },
    {
      icon: <Wrench className="w-12 h-12 text-emerald-600" />,
      title: 'Metal Painting',
      description: 'Professional metal painting with anti-rust treatments and durable coatings.',
    },
    {
      icon: <Droplets className="w-12 h-12 text-emerald-600" />,
      title: 'Waterproofing',
      description: 'Complete waterproofing solutions to protect your property from water damage.',
    },
    {
      icon: <Palette className="w-12 h-12 text-emerald-600" />,
      title: 'Texture Services',
      description: 'Creative texture painting and decorative finishes for unique wall treatments.',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            OUR <span className="text-emerald-600">SERVICES</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            We offer comprehensive painting and waterproofing services to transform and protect your spaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <a
              key={index}
              href="/services"
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer"
            >
              <div className="flex justify-center mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center group-hover:text-emerald-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-700 text-center leading-relaxed">
                {service.description}
              </p>
            </a>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="/services"
            className="inline-block bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-700 transition-colors shadow-lg"
          >
            View All Services
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;