import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Ruler, Sparkles, HeartHandshake } from 'lucide-react';

export const EveryHomeDeservesLuxury: React.FC = () => {
  const stats = [
    { number: '500+', label: 'Completed Installations' },
    { number: '100%', label: 'Custom Measurements' },
    { number: 'Imported', label: 'Hertex & Stoff Fabrics' },
    { number: 'Expert', label: 'Professional Fitting' },
  ];

  return (
    <section id="about" className="py-24 bg-[#FAF9F6] dark:bg-[#0F2027] transition-colors duration-300 relative overflow-hidden">
      {/* Background Decorative Accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#F3F1EC] dark:bg-[#152932] -z-0 rounded-l-3xl hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Large Luxury Image with Overlay Badge */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group border border-gray-200/50 dark:border-white/10">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85"
                alt="Every Home Deserves Luxury — Chic Interiors"
                className="w-full h-[520px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Image Floating Caption */}
              <div className="absolute bottom-6 left-6 right-6 text-white p-6 glass-card rounded-xl">
                <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-amber-300 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Bespoke Excellence</span>
                </div>
                <p className="font-serif text-lg font-medium">
                  "Curating architectural softness, light control, and private luxury for Zimbabwe’s finest homes."
                </p>
              </div>
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-gradient-to-br from-[#0F2027] via-[#203A43] to-[#2C5364] text-white p-6 rounded-2xl shadow-2xl max-w-xs border border-white/10 hidden sm:block">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-white/10 rounded-xl">
                  <Award className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold">Uncompromising Quality</h4>
                  <p className="text-xs text-gray-300">From initial consultation to precision steamer touch-up.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Content & Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center space-y-6"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2C5364] dark:text-teal-400 block mb-2">
                Our Philosophy
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F2027] dark:text-white leading-tight">
                Every Home Deserves Luxury.
              </h2>
            </div>

            <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed font-light">
              At <strong className="font-medium text-[#0F2027] dark:text-white">Chic Interiors</strong>, we believe window treatments and wall coverings are not merely accessories — they are the architectural soul of a room.
            </p>

            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed font-light">
              We help homeowners, interior designers, corporate leaders, and boutique hotels create elegant spaces through carefully selected luxury curtains, wave tracking systems, roller blinds, textured wallpapers, and imported fabrics from world-renowned mills like Hertex and Stoff.
            </p>

            {/* Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 shadow-sm">
                <Ruler className="w-5 h-5 text-[#2C5364] dark:text-teal-400 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-xs font-semibold text-[#0F2027] dark:text-white uppercase tracking-wider">Custom Measurements</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Laser-precise drop calculations and ceiling recess fittings.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-[#2C5364] dark:text-teal-400 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-xs font-semibold text-[#0F2027] dark:text-white uppercase tracking-wider">Imported Materials</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Authentic linen, triple-weave blockout & high-grade vinyls.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 shadow-sm">
                <HeartHandshake className="w-5 h-5 text-[#2C5364] dark:text-teal-400 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-xs font-semibold text-[#0F2027] dark:text-white uppercase tracking-wider">End-to-End Care</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">From fabric sampling at your doorstep to final steaming.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3.5 rounded-xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 shadow-sm">
                <Sparkles className="w-5 h-5 text-[#2C5364] dark:text-teal-400 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-xs font-semibold text-[#0F2027] dark:text-white uppercase tracking-wider">Bespoke Styling</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Harmonized color palettes and luxury soft furnishings.</p>
                </div>
              </div>
            </div>

            {/* Statistics Counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-gray-200 dark:border-white/10">
              {stats.map((st, idx) => (
                <div key={idx} className="text-left">
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2027] dark:text-white">
                    {st.number}
                  </div>
                  <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-0.5">
                    {st.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
