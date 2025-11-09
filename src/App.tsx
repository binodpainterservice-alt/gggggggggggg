import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import CallToAction from './components/CallToAction';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingPhoneButton from './components/FloatingPhoneButton';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <WhyChooseUs />
      <Services />
      <CallToAction />
      <Gallery />
      <Contact />
      <Footer />
      <FloatingPhoneButton />
    </div>
  );
}

export default App;