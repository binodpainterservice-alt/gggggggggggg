import React from 'react';
import { ArrowRight } from 'lucide-react';

const Gallery = () => {
  const galleryImages = [
    {
      src: '/WhatsApp Image 2025-10-26 at 17.35.20_dee54762.jpg',
      alt: 'Custom wood furniture painting and restoration work',
    },
    {
      src: '/WhatsApp Image 2025-10-26 at 17.35.26_f28429bb.jpg',
      alt: 'Premium texture wall finishes and decorative painting',
    },
    {
      src: '/WhatsApp Image 2025-10-26 at 17.35.25_da31c3ea.jpg',
      alt: 'Silk plaster wall covering samples and texture options',
    },
    {
      src: '/WhatsApp Image 2025-10-26 at 17.35.26_1099d38c.jpg',
      alt: 'Professional interior painting with elegant white finish',
    },
    {
      src: '/WhatsApp Image 2025-10-26 at 17.35.26_d85cb42f.jpg',
      alt: 'Modern interior design with marble flooring and premium finishes',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our Work Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of completed projects showcasing quality craftsmanship and attention to detail
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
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
              <div className="absolute inset-0 bg-emerald-600 bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="/gallery"
            className="inline-flex items-center bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-700 transition-colors shadow-lg"
          >
            View All Projects
            <ArrowRight className="ml-2" size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;