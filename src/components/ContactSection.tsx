import React from 'react';
import { motion } from 'motion/react';
import { BUSINESS_INFO } from '../data/mockData';
import { Phone, MessageSquare, Mail, Clock, MapPin, Send, ExternalLink } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#FAF9F6] dark:bg-[#0F2027] transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2C5364] dark:text-teal-400 block mb-2">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F2027] dark:text-white tracking-tight mb-4">
            Contact Chic Interiors
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            Visit our Harare showroom or request a master technician site visit at your convenience.
          </p>
        </motion.div>

        {/* Contact Info Cards Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          
          {/* Direct Phone */}
          <a
            href={`tel:${BUSINESS_INFO.phoneClean}`}
            className="bg-white dark:bg-[#152932] p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100 dark:border-white/10 group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#F3F1EC] dark:bg-[#203A43] text-[#0F2027] dark:text-teal-300 flex items-center justify-center mb-4 group-hover:bg-[#0F2027] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#0F2027] transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">Direct Call</span>
              <h3 className="font-serif text-lg font-bold text-[#0F2027] dark:text-white">
                {BUSINESS_INFO.phone}
              </h3>
            </div>
            <span className="text-xs text-[#2C5364] dark:text-teal-400 mt-4 font-semibold flex items-center">
              Call Now <ExternalLink className="w-3 h-3 ml-1" />
            </span>
          </a>

          {/* WhatsApp Direct */}
          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hello%20Chic%20Interiors%2C%20I%20would%20like%20to%20inquire%20about%20your%20luxury%20curtains%20and%20wallpapers.`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-950/80 text-white p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-emerald-500/30 group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300 block mb-1">WhatsApp Chat</span>
              <h3 className="font-serif text-lg font-bold text-white">
                +263 77 382 4395
              </h3>
            </div>
            <span className="text-xs text-emerald-400 mt-4 font-semibold flex items-center">
              Chat on WhatsApp <Send className="w-3 h-3 ml-1" />
            </span>
          </a>

          {/* Email */}
          <a
            href={`mailto:${BUSINESS_INFO.email}`}
            className="bg-white dark:bg-[#152932] p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100 dark:border-white/10 group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#F3F1EC] dark:bg-[#203A43] text-[#0F2027] dark:text-teal-300 flex items-center justify-center mb-4 group-hover:bg-[#0F2027] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#0F2027] transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">Email Inquiry</span>
              <h3 className="font-serif text-sm font-bold text-[#0F2027] dark:text-white truncate">
                {BUSINESS_INFO.email}
              </h3>
            </div>
            <span className="text-xs text-[#2C5364] dark:text-teal-400 mt-4 font-semibold flex items-center">
              Send Email <ExternalLink className="w-3 h-3 ml-1" />
            </span>
          </a>

          {/* Business Hours */}
          <div className="bg-white dark:bg-[#152932] p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-white/10 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#F3F1EC] dark:bg-[#203A43] text-[#0F2027] dark:text-teal-300 flex items-center justify-center mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">Operating Hours</span>
              <p className="text-xs text-[#0F2027] dark:text-white font-medium leading-relaxed">
                {BUSINESS_INFO.hours}
              </p>
            </div>
            <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider mt-2">
              ● Open For Appointments
            </span>
          </div>

        </motion.div>

        {/* Interactive Location & Map Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-white dark:bg-[#152932] rounded-3xl overflow-hidden shadow-xl border border-gray-200 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-0 text-left"
        >
          
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-[#2C5364] dark:text-teal-400 mb-2">
                <MapPin className="w-4 h-4" />
                <span>Harare Showroom</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#0F2027] dark:text-white mb-4">
                Chic Interiors Studio
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-light leading-relaxed mb-6">
                {BUSINESS_INFO.address}
              </p>

              <div className="space-y-3 text-xs text-gray-600 dark:text-gray-300">
                <div className="p-3 bg-[#FAF9F6] dark:bg-white/5 rounded-xl border border-gray-100 dark:border-white/5">
                  <strong className="text-[#0F2027] dark:text-white font-semibold block">In-Person Swatch Gallery:</strong>
                  Touch and compare over 200+ Hertex and Stoff fabric rolls, wave tracks, and wallpapers in natural daylight.
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 dark:border-white/10">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-white bg-[#0F2027] dark:bg-white dark:text-[#0F2027] px-6 py-3 rounded-full hover:bg-[#203A43] dark:hover:bg-amber-300 transition-all shadow-md"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 ml-2" />
              </a>
            </div>
          </div>

          {/* Map Representation */}
          <div className="lg:col-span-7 relative h-72 sm:h-auto min-h-[320px] bg-gray-200 dark:bg-gray-800">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80')` }}>
              <div className="absolute inset-0 bg-[#0F2027]/60 backdrop-blur-xs flex items-center justify-center p-6 text-center text-white">
                <div className="glass-card p-6 rounded-2xl max-w-sm">
                  <MapPin className="w-8 h-8 text-amber-400 mx-auto mb-2 animate-bounce" />
                  <h4 className="font-serif font-bold text-lg">Chic Interiors Studio</h4>
                  <p className="text-xs text-gray-300 mt-1">{BUSINESS_INFO.address}</p>
                </div>
              </div>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
