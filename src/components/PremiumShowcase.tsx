import React from 'react';
import { motion } from 'motion/react';
import { PROJECT_SHOWCASES } from '../data/mockData';
import { MapPin, Sparkles, Calendar } from 'lucide-react';

interface PremiumShowcaseProps {
  onOpenBookModal: () => void;
}

export const PremiumShowcase: React.FC<PremiumShowcaseProps> = ({ onOpenBookModal }) => {
  return (
    <section id="projects" className="py-24 bg-[#F3F1EC] dark:bg-[#152932] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2C5364] dark:text-teal-400 block mb-2">
            Architectural Portfolios
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F2027] dark:text-white tracking-tight mb-4">
            Premium Transformations
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            Witness how custom floor-to-ceiling wave curtains, imported Hertex textiles, and motorized systems elevate modern living rooms, luxury bedrooms, executive boardrooms, and boutique hotels in Zimbabwe.
          </p>
        </div>

        {/* Alternating Showcase Cards */}
        <div className="space-y-16">
          {PROJECT_SHOWCASES.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white dark:bg-[#0F2027] rounded-3xl p-6 sm:p-8 shadow-lg border border-gray-100 dark:border-white/10 overflow-hidden`}
              >
                {/* Image Section */}
                <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'} relative group overflow-hidden rounded-2xl h-[380px] sm:h-[460px]`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70" />

                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-xs px-3.5 py-1.5 rounded-full border border-white/20 flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-300" />
                    <span>{project.location}</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'} flex flex-col justify-center space-y-5 text-left`}>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2C5364] dark:text-teal-400">
                    {project.category}
                  </span>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2027] dark:text-white leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed font-light">
                    {project.description}
                  </p>

                  <div className="pt-2">
                    <h4 className="text-[11px] font-semibold text-[#0F2027] dark:text-white uppercase tracking-wider mb-2 flex items-center">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 mr-1.5" />
                      Key Features Fitted
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.keyElements.map((elem, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-3 py-1 rounded-full bg-[#F3F1EC] dark:bg-white/10 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-white/10 font-medium"
                        >
                          {elem}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={onOpenBookModal}
                      className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-white bg-[#0F2027] dark:bg-white dark:text-[#0F2027] px-6 py-3 rounded-full hover:bg-[#203A43] dark:hover:bg-amber-300 transition-all shadow-md"
                    >
                      <Calendar className="w-3.5 h-3.5 mr-2" />
                      Request Similar Design
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
