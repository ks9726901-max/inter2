import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../constants/images';
import { Award, Compass, ShieldCheck } from 'lucide-react';

const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '350+', label: 'Projects Completed' },
  { value: '15+', label: 'Design Awards' },
];

const team = [
  {
    name: 'Suhas K.',
    role: 'Founder & Principal Architect',
    image: IMAGES.founder,
    bio: 'B.Arch from SPA, with a passion for designing premium minimalist structures and luxury residences.',
  },
  {
    name: 'Ananya Rao',
    role: 'Lead Interior Designer',
    image: IMAGES.leadDesigner,
    bio: 'Specialist in custom modular design and lighting layouts. Dedicated to merging functionality with gold-accented style.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-charcoal-dark relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Core Layout: Narrative & Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-24">
          
          {/* Narrative Column */}
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-gold text-xs uppercase tracking-widest font-semibold block mb-4"
            >
              The Studio
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-serif text-4xl md:text-5xl text-white font-medium mb-8 leading-tight"
            >
              Timeless Aesthetics <br />
              Crafted in Vijayawada
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 text-ivory/80 font-light leading-relaxed text-base md:text-lg"
            >
              <p>
                Invento Design Studio was born from a desire to elevate interior spaces into artistic, functional stories. Founded with a vision to combine clean lines, premium materials, and custom craftsmanship, we specialize in high-end residential and commercial architecture.
              </p>
              <p>
                Operating out of Vijayawada and servicing clients across Andhra Pradesh and Telangana, we balance luxury with utility. From initial 3D walkthroughs to turnkey execution, our team guarantees precision, transparency, and exquisite detail.
              </p>
            </motion.div>

            {/* Core Values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
              <div className="flex flex-col gap-2">
                <Compass className="text-gold" size={28} />
                <h4 className="font-serif text-lg text-white font-medium mt-2">Bespoke Design</h4>
                <p className="text-sm text-ivory/60 font-light">Custom concepts tailored to your personal design narrative.</p>
              </div>
              <div className="flex flex-col gap-2">
                <Award className="text-gold" size={28} />
                <h4 className="font-serif text-lg text-white font-medium mt-2">Premium Quality</h4>
                <p className="text-sm text-ivory/60 font-light">Direct sourcing of finest marble, wood veneer, and fittings.</p>
              </div>
              <div className="flex flex-col gap-2">
                <ShieldCheck className="text-gold" size={28} />
                <h4 className="font-serif text-lg text-white font-medium mt-2">Turnkey Execution</h4>
                <p className="text-sm text-ivory/60 font-light">End-to-end management, ensuring hassle-free handover.</p>
              </div>
            </div>
          </div>

          {/* Featured Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-5 relative"
          >
            <div className="border border-gold/20 p-3 relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-gold" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-gold" />
              <img
                src={IMAGES.aboutStudio}
                alt="Invento Luxury Dining Space"
                className="w-full h-[450px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>

        </div>

        {/* Stats Section */}
        <div className="border-t border-b border-gold/10 py-12 mb-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-center bg-charcoal/30 backdrop-blur-sm">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="flex flex-col justify-center"
            >
              <span className="font-serif text-5xl md:text-6xl text-gold font-semibold tracking-tight">{stat.value}</span>
              <span className="text-xs uppercase tracking-widest text-ivory/60 mt-2 font-medium">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Team Section */}
        <div>
          <div className="text-center mb-16">
            <span className="text-gold text-xs uppercase tracking-widest font-semibold block mb-2">The Artisans</span>
            <h3 className="font-serif text-3xl md:text-4xl text-white font-medium">Meet Our Leaders</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="glass-panel p-6 flex flex-col sm:flex-row gap-6 hover:border-gold/30 transition-colors duration-300"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full sm:w-36 h-48 object-cover rounded-none grayscale hover:grayscale-0 transition-all duration-500"
                />
                <div className="flex flex-col justify-center">
                  <h4 className="font-serif text-xl text-white font-medium">{member.name}</h4>
                  <span className="text-gold text-xs uppercase tracking-wider block mb-3 font-semibold">{member.role}</span>
                  <p className="text-sm text-ivory/70 font-light leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
