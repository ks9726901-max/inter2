import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const whatsappNumber = '919876543210';
  const preFilledText = encodeURIComponent('Hi Invento Design Studio, I would like to book a consultation for my space.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${preFilledText}`;

  return (
    <div 
      className="fixed bottom-8 right-8 z-40 flex items-center justify-end"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="mr-3 bg-charcoal border border-gold/30 text-gold px-4 py-2 text-xs uppercase tracking-widest font-semibold shadow-gold-soft pointer-events-none hidden md:block"
          >
            Chat on WhatsApp
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-14 h-14 bg-gold-gradient rounded-full flex items-center justify-center text-charcoal-dark shadow-luxury hover:scale-110 transition-transform duration-300"
        aria-label="Chat with Invento Design Studio on WhatsApp"
      >
        {/* Pulsing ring animation */}
        <span className="absolute inset-0 rounded-full bg-gold/20 animate-ping scale-110 pointer-events-none" />
        <MessageSquare size={24} className="fill-charcoal-dark" />
      </a>
    </div>
  );
}
