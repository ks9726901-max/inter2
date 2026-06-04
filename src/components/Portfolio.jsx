import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IMAGES } from '../constants/images';
import BeforeAfterSlider from './BeforeAfterSlider';
import { X, Calendar, MapPin, Layers, LayoutGrid, CheckCircle } from 'lucide-react';

const categories = ['All', 'Living Room', 'Bedroom', 'Kitchen', 'Office'];

const projects = [
  {
    id: 1,
    title: 'The Travertine Hearth',
    category: 'Living Room',
    location: 'Benz Circle, Vijayawada',
    year: '2025',
    image: IMAGES.livingRoom,
    size: '1,200 sq.ft Lounge',
    story: 'Designed for a prominent developer, this lounge is framed by a massive Turkish Travertine double-sided fireplace. It merges clean charcoal oak cabinetry with warm hidden linear LED coves, forming a cozy yet grand social hub.',
    highlights: ['Travertine Stone Cladding', 'Bespoke Oak Cabinetry', 'Concealed Accent Lighting', 'Italian Leather Seating']
  },
  {
    id: 2,
    title: 'The Velvet Sanctuary',
    category: 'Bedroom',
    location: 'Guntur, AP',
    year: '2024',
    image: IMAGES.bedroom,
    size: '450 sq.ft Suite',
    story: 'A master bedroom designed as a quiet cocoon away from the city noise. Features soundproofing panels integrated into a floor-to-ceiling emerald velvet headboard, offset by delicate brushed brass trim and warm dimming control.',
    highlights: ['Acoustic Velvet Headboard', 'Brushed Brass Inlays', 'Integrated Wardrobes', 'Smart Dimming Automation']
  },
  {
    id: 3,
    title: 'The Culinary Canvas',
    category: 'Kitchen',
    location: 'Moghalrajpuram, Vijayawada',
    year: '2025',
    image: IMAGES.kitchen,
    size: '300 sq.ft Kitchen',
    story: 'A premium modular kitchen combining Italian handleless design with state-of-the-art German soft-close fittings. Custom white quartz counters curve seamlessly, complementing the anti-fingerprint charcoal black panels.',
    highlights: ['German Soft-Close Systems', 'Curved White Quartz Island', 'Concealed Ventilation', 'Touch-to-open Pantries']
  },
  {
    id: 4,
    title: 'The Zenith Suite',
    category: 'Office',
    location: 'Hitech City, Hyderabad',
    year: '2025',
    image: IMAGES.office,
    size: '1,800 sq.ft Office',
    story: 'An executive office designed for a technology leader. Incorporates natural walnut wall paneling with structured copper detailing. A custom floating desk aligns with panoramic windows looking out to the cityscape.',
    highlights: ['Walnut Veneer Panelwork', 'Custom Floating Credenza', 'Copper Accents', 'Integrated Cable Hubs']
  },
  {
    id: 5,
    title: 'The Amber Oasis',
    category: 'Bedroom',
    location: 'Kanuru, Vijayawada',
    year: '2024',
    image: IMAGES.lighting, // using lighting/ambient detail image
    size: '400 sq.ft Bedroom',
    story: 'Designed for an art-collector couple, this room features textured concrete-finish plaster walls layered with custom gold lighting sconces. An amber glass partition exposes a spa-like master wet room.',
    highlights: ['Textured Concrete Plaster', 'Amber Glass Partitions', 'Custom Brass Sconces', 'Bespoke Vanity Layout']
  },
  {
    id: 6,
    title: 'The Concrete Contours',
    category: 'Living Room',
    location: 'One Town, Vijayawada',
    year: '2025',
    image: IMAGES.renovation, // using renovation detail image
    size: '950 sq.ft Lounge',
    story: 'A turnkey renovation project of a 30-year-old home. We demolished structural walls to create an open-concept living-dining zone framed by exposed micro-concrete columns and luxurious teak wood frames.',
    highlights: ['Open-Concept Demolition', 'Micro-Concrete Finishes', 'Teak Wood Accents', 'Smart Climate Layouts']
  }
];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-charcoal-dark relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-gold text-xs uppercase tracking-widest font-semibold block mb-2">Portfolio</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white font-medium mb-4">Curated Case Studies</h2>
          <p className="text-sm text-ivory/60 font-light max-w-lg mx-auto">Explore residential and commercial interior spaces tailored to perfection in Andhra Pradesh & Telangana.</p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-6 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 text-xs uppercase tracking-widest font-semibold transition-all duration-300 rounded-none ${
                filter === cat
                  ? 'bg-gold text-charcoal-dark shadow-gold-soft'
                  : 'bg-charcoal border border-white/5 text-ivory/70 hover:text-gold hover:border-gold/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={project.id}
                className="group relative cursor-pointer overflow-hidden border border-white/5 hover:border-gold/30 transition-all duration-500"
                onClick={() => setActiveProject(project)}
              >
                {/* Image */}
                <div className="h-80 overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-charcoal-dark/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="px-6 py-3 bg-charcoal border border-gold text-gold text-xs uppercase tracking-widest font-semibold">
                      Read Story
                    </span>
                  </div>
                </div>

                {/* Footer Info */}
                <div className="p-6 bg-charcoal-light flex justify-between items-center">
                  <div>
                    <span className="text-gold text-[10px] uppercase tracking-widest font-bold block mb-1">
                      {project.category}
                    </span>
                    <h3 className="font-serif text-lg text-white font-medium group-hover:text-gold transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>
                  <span className="text-xs text-ivory/40 flex items-center gap-1 font-light">
                    <MapPin size={12} className="text-gold" /> {project.location.split(',')[0]}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Before / After Slider Showcase block */}
        <div className="border-t border-gold/15 pt-20 max-w-5xl mx-auto">
          <BeforeAfterSlider />
        </div>

      </div>

      {/* Lightbox Case Study Popup */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal-dark/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="bg-charcoal border border-gold/25 w-full max-w-5xl h-[85vh] overflow-y-auto flex flex-col lg:flex-row relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-charcoal-dark border border-gold/20 hover:border-gold text-gold hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              {/* Photo Column */}
              <div className="lg:w-1/2 h-80 lg:h-full relative bg-charcoal-light">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Detail Column */}
              <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-between overflow-y-auto">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-widest font-bold text-gold mb-4">
                    <span>{activeProject.category}</span>
                    <span className="w-1.5 h-1.5 bg-gold/30 rounded-full" />
                    <span className="text-ivory/60 flex items-center gap-1">
                      <MapPin size={10} /> {activeProject.location}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl md:text-4xl text-white font-medium mb-6">
                    {activeProject.title}
                  </h3>

                  {/* Quick specs */}
                  <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-white/5 mb-6 text-xs text-ivory/70">
                    <span className="flex items-center gap-2">
                      <Layers size={14} className="text-gold" /> {activeProject.size}
                    </span>
                    <span className="flex items-center gap-2">
                      <Calendar size={14} className="text-gold" /> Completed {activeProject.year}
                    </span>
                  </div>

                  <p className="text-sm md:text-base text-ivory/80 font-light leading-relaxed mb-6">
                    {activeProject.story}
                  </p>

                  <h4 className="text-xs uppercase tracking-widest text-white font-semibold mb-3">Project Highlights:</h4>
                  <ul className="space-y-2 mb-8">
                    {activeProject.highlights.map((hl, idx) => (
                      <li key={idx} className="text-xs text-ivory/65 flex items-center gap-2">
                        <CheckCircle size={12} className="text-gold" />
                        {hl}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <a
                    href="#contact"
                    onClick={() => setActiveProject(null)}
                    className="w-full text-center block py-4 bg-gold-gradient text-charcoal-dark font-semibold text-xs tracking-widest uppercase hover:brightness-110 transition-all shadow-gold-soft"
                  >
                    Inquire About Similar Design
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
