import React from 'react';

const CallToAction = () => {
  return (
    <section 
      className="relative py-16 lg:py-24 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(/WhatsApp Image 2025-10-26 at 17.35.26_d85cb42f.jpg)',
      }}
    >
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-8">
          Ready to Transform Your Space?
        </h2>
        
        <div className="max-w-4xl mx-auto space-y-6 mb-12">
          <p className="text-lg text-gray-200 leading-relaxed">
            Your dream space is just a click away. Contact us today for a free quote or consultation, and let us bring 
            your vision to life with our expert painting services in kharar . Visit our Contact Us page to get started.
          </p>
          
          <p className="text-lg text-gray-200 leading-relaxed">
            At Binod House Painting and Services, we're not just painting walls; we're crafting the backdrop for 
            your life's most cherished moments.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+9198884-54533"
            className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            +9198884-54533
          </a>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;