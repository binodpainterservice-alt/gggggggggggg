import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-0.5 bg-gray-600"></div>
                <span className="text-gray-600 font-medium">Professional & Trusted Painters</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Transform Your Space with{' '}
                <span className="text-emerald-600">Expert Painting</span>
              </h1>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                At Binod House Painting and Services, we're dedicated to infusing your spaces with vibrancy and top-notch quality in Mohali and beyond. Our expertise spans across Chandigarh, Kharar, Panchkula, and Zirakpur, aiming to revitalize your homes and commercial spaces with unparalleled painting solutions.
              </p>
            </div>

            <div>
              <a
                href="tel:+9198884-54533"
                className="inline-block bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-700 transition-colors shadow-lg"
              >
                +9198884-54533
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="/WhatsApp Image 2025-10-26 at 17.35.26_f28429bb.jpg"
              alt="Professional interior painting work by Binod House Painting"
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;