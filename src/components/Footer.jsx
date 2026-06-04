import React from 'react';
import { ArrowUp, Compass } from 'lucide-react';

const Instagram = ({ size = 16, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const Facebook = ({ size = 16, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal-dark border-t border-white/5 pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Logo & Narrative */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-serif text-2xl font-bold tracking-widest text-white">INVENTO</span>
              <span className="text-gold font-serif text-[10px] tracking-widest border border-gold/30 px-1 py-0.5 rounded">STUDIO</span>
            </div>
            <p className="text-sm text-ivory/60 font-light leading-relaxed max-w-sm">
              We design luxury, artistic, and functional residential and commercial interior spaces. Headquartered in Benz Circle, Vijayawada.
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-widest text-gold font-semibold mb-6">Explore</h4>
            <ul className="space-y-3 text-sm text-ivory/70 font-light">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-gold transition-colors">Portfolio</a></li>
              <li><a href="#process" className="hover:text-gold transition-colors">Our Process</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="lg:col-span-4">
            <h4 className="text-xs uppercase tracking-widest text-gold font-semibold mb-6">Follow Our Craft</h4>
            <div className="flex gap-4 mb-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 border border-white/10 hover:border-gold text-ivory/60 hover:text-gold flex items-center justify-center transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 border border-white/10 hover:border-gold text-ivory/60 hover:text-gold flex items-center justify-center transition-colors"
                aria-label="Facebook Page"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 border border-white/10 hover:border-gold text-ivory/60 hover:text-gold flex items-center justify-center transition-colors"
                aria-label="Pinterest Board"
              >
                <Compass size={16} />
              </a>
            </div>
            <p className="text-xs text-ivory/50 font-light leading-relaxed">
              We post daily updates of our ongoing construction and styling sessions in Vijayawada & Hyderabad.
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-xs text-ivory/45 font-light text-center sm:text-left">
            © {new Date().getFullYear()} Invento Design Studio. All rights reserved. <br />
            <span className="text-[10px] tracking-wider uppercase text-gold/60 mt-1 block">Luxury Interior Designers in Vijayawada</span>
          </div>

          {/* Scroll to top button */}
          <button
            onClick={scrollToTop}
            className="p-3 bg-charcoal border border-white/10 hover:border-gold text-ivory/60 hover:text-gold transition-all duration-300 flex items-center gap-2 group text-xs uppercase tracking-widest font-semibold"
            aria-label="Scroll to top"
          >
            Back to Top <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
