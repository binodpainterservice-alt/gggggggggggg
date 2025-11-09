import React from 'react';
import { MapPin, Award, Users, DollarSign, Clock, ThumbsUp } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <MapPin className="w-12 h-12 text-emerald-600" />,
      title: 'Local Expertise',
      description: 'Deep understanding of local climate and building requirements in Mohali region.',
    },
    {
      icon: <Award className="w-12 h-12 text-emerald-600" />,
      title: 'Quality Materials',
      description: 'We use only premium quality paints and materials from trusted brands.',
    },
    {
      icon: <Users className="w-12 h-12 text-emerald-600" />,
      title: 'Experienced Professionals',
      description: 'Our skilled team brings years of expertise to every project.',
    },
    {
      icon: <DollarSign className="w-12 h-12 text-emerald-600" />,
      title: 'Transparent Pricing',
      description: 'No hidden costs - clear, upfront pricing for all our services.',
    },
    {
      icon: <Clock className="w-12 h-12 text-emerald-600" />,
      title: 'Timely Completion',
      description: 'We respect your time and complete projects within agreed timelines.',
    },
    {
      icon: <ThumbsUp className="w-12 h-12 text-emerald-600" />,
      title: 'Guaranteed Satisfaction',
      description: 'Your satisfaction is our priority with quality assurance guarantee.',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            WHY CHOOSE <span className="text-emerald-600">US</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Discover what makes us the preferred choice for painting services in Mohali and surrounding areas.
          </p>
        </div>

        <div className="space-y-16">
          {features.map((feature, index) => (
            <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="flex items-center space-x-4">
                  <div className="group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">{feature.title}</h3>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {feature.description}
                </p>
              </div>
              
              <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <img
                  src={
                    index === 0 ? '/WhatsApp Image 2025-10-26 at 17.35.26_1099d38c.jpg' :
                    index === 1 ? '/WhatsApp Image 2025-10-26 at 17.35.20_dee54762.jpg' :
                    index === 2 ? '/WhatsApp Image 2025-10-26 at 17.35.25_da31c3ea.jpg' :
                    index === 3 ? '/WhatsApp Image 2025-10-26 at 17.35.26_f28429bb.jpg' :
                    index === 4 ? '/WhatsApp Image 2025-10-26 at 17.35.26_d85cb42f.jpg' :
                    '/WhatsApp Image 2025-10-26 at 17.35.26_1099d38c.jpg'
                  }
                  alt={`${feature.title} - Professional painting work`}
                  className="w-full h-80 object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-2">
                    {feature.icon}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <a
            href="tel:+9198884-54533"
            className="inline-block bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-700 transition-colors shadow-lg"
          >
            Get Free Quote Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;