import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserCheck, FileText, Layout, Wrench, Key, Check } from 'lucide-react';

const steps = [
  {
    num: '01',
    title: 'Consultation',
    subtitle: 'Understanding Your Space',
    icon: UserCheck,
    duration: 'Week 1',
    desc: 'We meet at your site or our Vijayawada office. We outline your lifestyle requirements, aesthetic tastes (minimalist, classic, eclectic), and align on budget scope and scheduling checklists.',
    deliverables: ['Detailed Space Questionnaire', 'Initial Site Measurement Report', 'Budget Allocation Matrix']
  },
  {
    num: '02',
    title: 'Concept',
    subtitle: 'Moodboards & Materials',
    icon: FileText,
    duration: 'Week 2-3',
    desc: 'Our design leads establish the design vocabulary. We present digital moodboards, color palettes, and physically inspect material samples (veneers, quartz countertops, laminates, fabrics).',
    deliverables: ['Design Direction Document', 'Physical Material Palette', 'Preliminary Space Plans']
  },
  {
    num: '03',
    title: 'Design',
    subtitle: '3D Renders & Technicals',
    icon: Layout,
    duration: 'Week 4-5',
    desc: 'We develop highly detailed 3D photorealistic visualization files. Simultaneously, we prepare the complete working drawing booklets (electrical loops, ceiling elevation sections, plumbing grids).',
    deliverables: ['Photorealistic 3D Visualizations', 'False Ceiling & Electrical Drawings', 'Modular Unit Specifications']
  },
  {
    num: '04',
    title: 'Execution',
    subtitle: 'Craftsmanship & Assembly',
    icon: Wrench,
    duration: 'Week 6-12',
    desc: 'The real magic happens. Our experienced site managers inspect the civil alterations, false ceiling installation, electrical duct routing, and custom carpentry fit-outs on-site.',
    deliverables: ['Weekly Site Progress Reports', 'Quality Control Checklists', 'Material Delivery Inspections']
  },
  {
    num: '05',
    title: 'Handover',
    subtitle: 'Styling & Keys Release',
    icon: Key,
    duration: 'Week 13',
    desc: 'We clean, polish, and style your space with handpicked accessories. We perform a final walkthrough with you, handing over the warranty portfolio and maintenance guidance documents.',
    deliverables: ['Final Styling & Decor Session', 'Warranty & Material Logs', '1-Year Maintenance Plan']
  }
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const ActiveIcon = steps[activeStep].icon;

  return (
    <section id="process" className="py-24 bg-charcoal relative">
      {/* Visual top grid decor */}
      <div className="absolute top-0 right-0 w-96 h-[1px] bg-gradient-to-l from-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-20">
          <span className="text-gold text-xs uppercase tracking-widest font-semibold block mb-2">Our Workflow</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white font-medium">The Journey to Perfection</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
        </div>

        {/* Timeline Horizontal Line / Selectors */}
        <div className="relative max-w-4xl mx-auto mb-16 px-4">
          {/* Horizontal Line background */}
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-white/5 -translate-y-1/2 hidden md:block" />
          
          {/* Progress fill line */}
          <div 
            className="absolute top-1/2 left-0 h-[2px] bg-gold-gradient -translate-y-1/2 transition-all duration-500 hidden md:block" 
            style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
          />

          {/* Stepper Buttons */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0 relative z-10">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              const isActive = activeStep === idx;
              const isPassed = activeStep > idx;

              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className="flex md:flex-col items-center gap-4 md:gap-3 group focus:outline-none w-full md:w-auto"
                >
                  {/* Step Bubble */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${
                    isActive 
                      ? 'bg-gold border-gold text-charcoal shadow-gold-soft scale-110' 
                      : isPassed
                        ? 'bg-charcoal border-gold text-gold'
                        : 'bg-charcoal-light border-white/10 text-ivory/40 group-hover:text-gold group-hover:border-gold/30'
                  }`}>
                    {isPassed ? <Check size={18} /> : <StepIcon size={18} />}
                  </div>

                  {/* Step Label */}
                  <div className="text-left md:text-center">
                    <span className={`text-[10px] tracking-wider uppercase font-semibold block ${isActive ? 'text-gold' : 'text-ivory/40'}`}>
                      Step {step.num}
                    </span>
                    <span className={`text-xs font-serif tracking-widest font-medium block mt-0.5 ${isActive ? 'text-white' : 'text-ivory/60'}`}>
                      {step.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Step details box */}
        <div className="max-w-4xl mx-auto glass-panel p-8 md:p-12 min-h-[350px] relative overflow-hidden bg-charcoal-light">
          {/* Subtle large watermarked step number */}
          <div className="absolute right-0 bottom-0 text-white/[0.02] text-[180px] font-serif font-bold leading-none pointer-events-none select-none">
            {steps[activeStep].num}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10"
            >
              {/* Left Column: Description */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-gold/10 border border-gold/20 text-gold text-[10px] uppercase font-bold tracking-widest">
                    {steps[activeStep].duration}
                  </span>
                  <span className="text-ivory/40 text-xs font-light">| Stage {steps[activeStep].num}</span>
                </div>

                <h3 className="font-serif text-2xl md:text-3xl text-white font-medium mb-2">
                  {steps[activeStep].subtitle}
                </h3>
                
                <p className="text-sm md:text-base text-ivory/70 font-light leading-relaxed mt-4">
                  {steps[activeStep].desc}
                </p>
              </div>

              {/* Right Column: Key Deliverables */}
              <div className="lg:col-span-5 bg-charcoal-muted/30 p-6 border border-white/5">
                <h4 className="text-xs uppercase tracking-widest text-gold font-semibold mb-4 border-b border-white/5 pb-2">
                  Key Deliverables
                </h4>
                <ul className="space-y-3">
                  {steps[activeStep].deliverables.map((del, dIdx) => (
                    <li key={dIdx} className="text-xs md:text-sm text-ivory/80 flex items-start gap-2.5 font-light">
                      <span className="w-1.5 h-1.5 bg-gold mt-1.5 rounded-full shrink-0" />
                      {del}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
