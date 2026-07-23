import React from 'react';
import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data/mockData';
import { Star, Quote, CheckCircle } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#FAF9F6] dark:bg-[#0F2027] transition-colors duration-300 relative">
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
            Client Satisfaction
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F2027] dark:text-white tracking-tight mb-4">
            Words of Appreciation
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            Read how homeowners, architects, and estate managers experience Chic Interiors' commitment to luxury, speed, and precision.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white dark:bg-[#152932] p-8 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-white/10 flex flex-col justify-between relative group"
            >
              <Quote className="w-10 h-10 text-[#F3F1EC] dark:text-white/10 absolute top-6 right-6 pointer-events-none group-hover:text-amber-500/20 transition-colors" />

              <div>
                {/* 5 Star Rating */}
                <div className="flex items-center space-x-1 mb-6 text-amber-400">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-700 dark:text-gray-200 text-sm sm:text-base font-light leading-relaxed mb-6 italic">
                  "{test.quote}"
                </p>
              </div>

              {/* Client Info */}
              <div className="pt-6 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-[#0F2027] dark:text-white text-base flex items-center">
                    <span>{test.clientName}</span>
                    <CheckCircle className="w-4 h-4 text-emerald-500 ml-1.5" title="Verified Client" />
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 font-light">
                    {test.roleOrLocation}
                  </p>
                </div>

                <span className="text-[10px] font-semibold tracking-wider text-[#2C5364] dark:text-teal-300 bg-[#F3F1EC] dark:bg-white/10 px-2.5 py-1 rounded-full uppercase">
                  {test.projectType}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
