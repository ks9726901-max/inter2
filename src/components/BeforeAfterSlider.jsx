import React, { useState, useRef } from 'react';
import { IMAGES } from '../constants/images';

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; // x coordinate relative to container
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e) => {
    if (!containerRef.current || !e.touches[0]) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-6 text-center">
        <h4 className="font-serif text-2xl text-white font-medium mb-2">Transformative Craftsmanship</h4>
        <p className="text-xs uppercase tracking-widest text-gold font-semibold">Drag the slider to see Before & After</p>
      </div>

      <div 
        ref={containerRef}
        className="relative w-full h-[400px] md:h-[500px] overflow-hidden select-none border border-gold/10 group cursor-ew-resize"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (Background) */}
        <img 
          src={IMAGES.after} 
          alt="Luxury Bathroom Design" 
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute right-4 bottom-4 bg-charcoal-dark/70 backdrop-blur-sm text-gold px-3 py-1 text-xs uppercase tracking-widest font-semibold border border-gold/20 pointer-events-none">
          After (Invento Finish)
        </div>

        {/* Before Image (Foreground - Clipped) */}
        <div 
          className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
          style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
        >
          <img 
            src={IMAGES.before} 
            alt="Unfinished Room State" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div className="absolute left-4 bottom-4 bg-charcoal-dark/70 backdrop-blur-sm text-white/80 px-3 py-1 text-xs uppercase tracking-widest font-semibold border border-white/10 pointer-events-none">
          Before Construction
        </div>

        {/* Custom Drag Handle */}
        <div 
          className="absolute top-0 bottom-0 w-[2px] bg-gold pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-charcoal border border-gold rounded-full flex items-center justify-center shadow-gold-soft">
            <span className="text-gold font-bold text-xs tracking-tighter select-none font-serif">I I</span>
          </div>
        </div>
      </div>
    </div>
  );
}
