import React from 'react';
import { motion } from 'framer-motion';
import { Home, Briefcase, ChefHat, Lightbulb, Box, RefreshCw, ArrowUpRight } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Residential Interior Design',
    desc: 'Bespoke designs for luxury villas, apartments, and penthouses. Handpicked fabrics, custom furniture, and harmonious styling.',
    features: ['Living Rooms', 'Master Bedrooms', 'Guest Suites', 'Home Theatres']
  },
  {
    icon: Briefcase,
    title: 'Commercial & Office Spaces',
    desc: 'Functional corporate layouts that drive productivity and represent your brand identity. Reception lobbies, executive cabins, and workspaces.',
    features: ['Boardrooms', 'Executive Cabins', 'Collaborative Zones', 'Lobby Lounges']
  },
  {
    icon: ChefHat,
    title: 'Modular Kitchen & Wardrobe',
    desc: 'State-of-the-art modular kitchen setups with premium acrylic/veneered finish, soft-close hardware, and optimized corner storage.',
    features: ['German Hardware', 'Granite/Quartz tops', 'Walk-in Closets', 'Pull-out pantries']
  },
  {
    icon: Lightbulb,
    title: 'False Ceiling & Lighting Design',
    desc: 'Atmospheric light planning and detailed gypsum/grid ceiling designs. Custom chandelier alignments and concealed ambient profiles.',
    features: ['Gypsum Boards', 'Cove Lighting', 'Smart Automation', 'Magnetic Track Lights']
  },
  {
    icon: Box,
    title: '3D Visualization & Walk-throughs',
    desc: 'Photorealistic render previews and interactive 3D virtual walkthroughs. Experience your future home before construction starts.',
    features: ['VR Renderings', 'High-res Mockups', 'Material Board Previews', 'Space walkthroughs']
  },
  {
    icon: RefreshCw,
    title: 'Renovation & Turnkey Projects',
    desc: 'Complete architectural overhauls from demolitions to polish and handover. Full structural remodeling handled by trusted site managers.',
    features: ['Hassle-free Handover', 'Civil Alterations', 'Material Procurement', 'Post-handover Care']
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-charcoal relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold text-xs uppercase tracking-widest font-semibold block mb-2"
          >
            Our Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-5xl text-white font-medium"
          >
            Specialized Interior Services
          </motion.h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group p-8 bg-charcoal-light border border-white/5 hover:border-gold/30 hover:bg-charcoal-muted transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  {/* Icon */}
                  <div className="w-14 h-14 bg-charcoal flex items-center justify-center border border-gold/25 group-hover:border-gold group-hover:bg-gold-gradient group-hover:text-charcoal-dark text-gold transition-all duration-500 mb-8 rounded-none">
                    <IconComponent size={24} />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-2xl text-white font-medium mb-4 group-hover:text-gold transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Desc */}
                  <p className="text-sm text-ivory/70 font-light leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>

                {/* Features List */}
                <div>
                  <ul className="border-t border-white/5 pt-4 space-y-2 mb-6">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="text-xs text-ivory/50 font-light flex items-center gap-2">
                        <span className="w-1 h-1 bg-gold rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-xs uppercase font-medium tracking-widest text-gold hover:text-white transition-colors duration-300 group-hover:translate-x-1 transition-transform"
                  >
                    Discuss project <ArrowUpRight size={12} />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
