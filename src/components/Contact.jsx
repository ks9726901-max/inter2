import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageSquare, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Vijayawada',
    projectType: 'Residential Interior Design',
    budget: '₹10 - ₹20 Lakhs',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        city: 'Vijayawada',
        projectType: 'Residential Interior Design',
        budget: '₹10 - ₹20 Lakhs',
        message: ''
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-charcoal relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-20">
          <span className="text-gold text-xs uppercase tracking-widest font-semibold block mb-2">Get in Touch</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white font-medium">Begin Your Space Story</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Info & Map Column */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h3 className="font-serif text-2xl text-white font-medium mb-6">Studio Info</h3>
              <p className="text-sm text-ivory/70 font-light leading-relaxed mb-8">
                Ready to craft your custom sanctuary? Visit our design hub in Vijayawada or connect with us directly. We service clients across Vijayawada, Guntur, and Hyderabad.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4 text-sm font-light text-ivory/80">
                  <div className="w-10 h-10 border border-gold/20 flex items-center justify-center text-gold shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-gold font-semibold block">Office Address</span>
                    4th Floor, Luxury Arch, Benz Circle, Vijayawada, AP - 520010
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm font-light text-ivory/80">
                  <div className="w-10 h-10 border border-gold/20 flex items-center justify-center text-gold shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-gold font-semibold block">Phone Call</span>
                    <a href="tel:+919876543210" className="hover:text-gold transition-colors">+91 98765 43210</a>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm font-light text-ivory/80">
                  <div className="w-10 h-10 border border-gold/20 flex items-center justify-center text-gold shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-gold font-semibold block">Email Address</span>
                    <a href="mailto:design@inventostudio.com" className="hover:text-gold transition-colors">design@inventostudio.com</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Styled Map Embed */}
            <div className="border border-gold/20 p-2 relative bg-charcoal-light">
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gold pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gold pointer-events-none" />
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3826.6666270921477!2d80.6483488759082!3d16.502931584252683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fab06d11f623%3A0xe54cb862a90ef59!2sBenz%20Circle%2C%20Vijayawada%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000" 
                width="100%" 
                height="280" 
                style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Invento Design Studio Benz Circle Location Map"
              />
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-charcoal-light border border-white/5 p-8 md:p-12 relative">
            <h3 className="font-serif text-2xl text-white font-medium mb-6">Send an Enquiry</h3>
            
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="w-16 h-16 bg-gold/10 border border-gold rounded-full flex items-center justify-center text-gold mb-6 animate-luxury-float">
                  <CheckCircle size={32} />
                </div>
                <h4 className="font-serif text-2xl text-white font-medium mb-2">Message Sent Successfully</h4>
                <p className="text-sm text-ivory/60 max-w-sm font-light">
                  Thank you for reaching out to Invento Design Studio. Our chief design consultant will contact you within the next 24 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 px-6 py-2.5 border border-gold text-gold text-xs uppercase tracking-widest font-semibold hover:bg-gold hover:text-charcoal transition-all duration-300"
                >
                  Send another request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col">
                    <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder="e.g. Suhas Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-charcoal border border-white/10 focus:border-gold px-4 py-3 text-sm text-white font-light focus:outline-none transition-colors rounded-none"
                    />
                  </div>
                  
                  {/* Phone */}
                  <div className="flex flex-col">
                    <label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-charcoal border border-white/10 focus:border-gold px-4 py-3 text-sm text-white font-light focus:outline-none transition-colors rounded-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* City */}
                  <div className="flex flex-col">
                    <label htmlFor="city" className="text-[10px] uppercase tracking-widest text-gold font-bold mb-2">City / Location *</label>
                    <input
                      type="text"
                      id="city"
                      required
                      placeholder="e.g. Vijayawada, Guntur, Hyderabad"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="bg-charcoal border border-white/10 focus:border-gold px-4 py-3 text-sm text-white font-light focus:outline-none transition-colors rounded-none"
                    />
                  </div>

                  {/* Project Type */}
                  <div className="flex flex-col">
                    <label htmlFor="projectType" className="text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Project Type</label>
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="bg-charcoal border border-white/10 focus:border-gold px-4 py-3 text-sm text-white font-light focus:outline-none transition-colors rounded-none cursor-pointer"
                    >
                      <option>Residential Interior Design</option>
                      <option>Commercial & Office Spaces</option>
                      <option>Modular Kitchen & Wardrobe</option>
                      <option>False Ceiling & Lighting Design</option>
                      <option>3D Visualization & Walk-throughs</option>
                      <option>Renovation & Turnkey Projects</option>
                    </select>
                  </div>
                </div>

                {/* Budget Range */}
                <div className="flex flex-col">
                  <label htmlFor="budget" className="text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Estimated Budget Range</label>
                  <select
                    id="budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="bg-charcoal border border-white/10 focus:border-gold px-4 py-3 text-sm text-white font-light focus:outline-none transition-colors rounded-none cursor-pointer"
                  >
                    <option>₹5 - ₹10 Lakhs</option>
                    <option>₹10 - ₹20 Lakhs</option>
                    <option>₹20 - ₹50 Lakhs</option>
                    <option>₹50 Lakhs - ₹1 Crore</option>
                    <option>₹1 Crore +</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col">
                  <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Requirements Details</label>
                  <textarea
                    id="message"
                    rows="4"
                    placeholder="Tell us about your spaces, scope, and stylistic preferences..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-charcoal border border-white/10 focus:border-gold px-4 py-3 text-sm text-white font-light focus:outline-none transition-colors rounded-none resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gold-gradient text-charcoal-dark font-semibold text-xs tracking-widest uppercase hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-gold-soft disabled:opacity-50"
                >
                  {loading ? 'Sending Request...' : 'Send Enquiry'} <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
