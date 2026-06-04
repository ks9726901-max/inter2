import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../constants/images';
import { ChevronDown, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image Container with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
        style={{ backgroundImage: `url(${IMAGES.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/30" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-16">
        <motion.span
          initial={{ letterSpacing: '0.1em', opacity: 0 }}
          animate={{ letterSpacing: '0.3em', opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="text-gold text-xs md:text-sm font-semibold uppercase tracking-widest block mb-4"
        >
          Vijayawada's Premier Design House
        </motion.span>

        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-medium leading-tight tracking-tight mb-6"
        >
          Where Spaces <br />
          <span className="italic font-normal text-gold">Tell Stories.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-ivory/80 text-base md:text-xl font-light tracking-wide max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          We craft luxurious, modern residential and commercial environments that integrate architecture, bespoke craftsmanship, and sensory detail.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 bg-gold-gradient text-charcoal-dark font-semibold text-sm tracking-widest uppercase transition-all duration-300 shadow-gold-soft hover:brightness-110 flex items-center justify-center gap-2 hover:scale-[1.02]"
          >
            Book Consultation <ArrowRight size={16} />
          </a>
          <a
            href="#portfolio"
            className="w-full sm:w-auto px-8 py-4 border border-ivory/20 hover:border-gold hover:text-gold text-white font-semibold text-sm tracking-widest uppercase transition-all duration-300 bg-charcoal/20 backdrop-blur-sm flex items-center justify-center gap-2 hover:scale-[1.02]"
          >
            View Portfolio
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-ivory/60 cursor-pointer"
        onClick={() => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="text-xs uppercase tracking-widest font-light">Scroll Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={20} className="text-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
