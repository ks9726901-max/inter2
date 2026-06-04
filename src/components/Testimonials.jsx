import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Chowdary',
    role: 'Homeowner',
    location: 'Kanuru, Vijayawada',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
    review: 'Invento Design Studio transformed our 4BHK apartment in Kanuru. The modular kitchen layout is a chef\'s dream and the gold-accented living room feels incredibly premium. Their attention to lighting details is exceptional!'
  },
  {
    name: 'Sneha Reddy',
    role: 'Managing Director, TechSpace',
    location: 'Jubilee Hills, Hyderabad',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    review: 'We hired Suhas and his team for our office lounge in Hitech City. Highly professional workspace layout, delivered within time. The custom walnut partition and acoustic wall panels are real showstoppers.'
  },
  {
    name: 'Dr. Venkat Ramana',
    role: 'Villa Owner',
    location: 'Benz Circle, Vijayawada',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    review: 'Our villa in Benz Circle looks straight out of an architectural journal. The before-after difference is unbelievable. The turnkey execution was completely transparent, with zero hidden costs.'
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const handleNext = () => {
    setDirection(1);
    setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[index];

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  return (
    <section id="testimonials" className="py-24 bg-charcoal-dark relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-20 border-b border-white/5 pb-12">
          <div className="lg:col-span-8">
            <span className="text-gold text-xs uppercase tracking-widest font-semibold block mb-2">Testimonials</span>
            <h2 className="font-serif text-4xl md:text-5xl text-white font-medium">Stories of Satifaction</h2>
          </div>
          
          {/* Google Review Integration Badge */}
          <div className="lg:col-span-4 flex items-center justify-start lg:justify-end gap-4">
            <div className="bg-charcoal p-4 border border-gold/20 flex flex-col items-center min-w-[150px]">
              <span className="font-serif text-3xl font-bold text-white">4.9<span className="text-gold text-lg">/5.0</span></span>
              <div className="flex gap-0.5 my-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-gold text-gold" />
                ))}
              </div>
              <span className="text-[10px] tracking-widest uppercase text-ivory/50">124 Google Reviews</span>
            </div>
            <div className="text-xs text-ivory/60 max-w-[180px] font-light leading-relaxed">
              Verified customer feedback from home and business owners in Vijayawada & Hyderabad.
            </div>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative px-4 md:px-12 min-h-[300px] flex flex-col justify-center">
          
          {/* Quote mark behind */}
          <Quote className="absolute top-0 left-0 text-white/[0.03] w-36 h-36 -translate-y-8 -translate-x-8 pointer-events-none" />

          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="text-center md:text-left flex flex-col md:flex-row gap-8 items-center"
            >
              {/* Client Avatar */}
              <img
                src={current.avatar}
                alt={current.name}
                className="w-24 h-24 rounded-full object-cover border border-gold p-1 shrink-0 shadow-gold-soft"
              />

              {/* Review Content */}
              <div>
                {/* Stars */}
                <div className="flex justify-center md:justify-start gap-1 mb-4">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-gold text-gold" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="font-serif text-lg md:text-xl text-white font-light italic leading-relaxed mb-6">
                  "{current.review}"
                </p>

                {/* Author Info */}
                <div>
                  <h4 className="font-serif text-lg text-white font-medium">{current.name}</h4>
                  <span className="text-xs text-gold uppercase tracking-widest font-semibold">
                    {current.role} • {current.location}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="flex justify-center md:justify-start gap-4 mt-12 md:ml-32">
            <button
              onClick={handlePrev}
              className="p-3 bg-charcoal border border-white/5 hover:border-gold text-white hover:text-gold transition-colors duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleNext}
              className="p-3 bg-charcoal border border-white/5 hover:border-gold text-white hover:text-gold transition-colors duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
