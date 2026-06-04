import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="relative min-h-screen bg-charcoal text-ivory font-sans overflow-x-hidden selection:bg-gold selection:text-charcoal-dark">
      {/* Floating Header */}
      <Navbar />

      {/* Landing Hero */}
      <Hero />

      {/* About Us (Narrative, Stats, Bios) */}
      <About />

      {/* Services Grid (6 categories) */}
      <Services />

      {/* Portfolio & Case Studies (Filterable gallery, Before/After slider, Lightbox details) */}
      <Portfolio />

      {/* Process Workflow (5 stages consultation to handover) */}
      <Process />

      {/* Testimonials (Review carousel + Google rating metrics) */}
      <Testimonials />

      {/* Contact & Enquiry Form (Inputs + Benz Circle Google Map) */}
      <Contact />

      {/* Footer details */}
      <Footer />

      {/* Floating Gold WhatsApp button */}
      <WhatsAppButton />
    </div>
  );
}
