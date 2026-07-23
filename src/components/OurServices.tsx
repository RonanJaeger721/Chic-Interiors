import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_LIST } from '../data/mockData';
import { ServiceItem } from '../types';
import {
  Compass,
  Ruler,
  Sparkles,
  Scissors,
  Cpu,
  SlidersHorizontal,
  Layers,
  Hammer,
  Home,
  Building2,
  CheckCircle2,
  X,
  Calendar,
  ArrowRight
} from 'lucide-react';

interface OurServicesProps {
  onOpenBookModal: () => void;
}

export const OurServices: React.FC<OurServicesProps> = ({ onOpenBookModal }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Map icon names to Lucide icons
  const getIcon = (name: string) => {
    switch (name) {
      case 'Compass': return <Compass className="w-6 h-6" />;
      case 'Ruler': return <Ruler className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'Scissors': return <Scissors className="w-6 h-6" />;
      case 'Cpu': return <Cpu className="w-6 h-6" />;
      case 'SlidersHorizontal': return <SlidersHorizontal className="w-6 h-6" />;
      case 'Layers': return <Layers className="w-6 h-6" />;
      case 'Hammer': return <Hammer className="w-6 h-6" />;
      case 'Home': return <Home className="w-6 h-6" />;
      case 'Building2': return <Building2 className="w-6 h-6" />;
      default: return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#FAF9F6] dark:bg-[#0F2027] transition-colors duration-300 relative">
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
            End-To-End Luxury Solutions
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F2027] dark:text-white tracking-tight mb-4">
            Our Services
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            From initial fabric sampling and laser measurement to master fitting and smart home integration, Chic Interiors handles every detail with meticulous craftsmanship.
          </p>
        </motion.div>

        {/* Services Grid (10 items) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {SERVICES_LIST.map((srv, index) => (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedService(srv)}
              className="group cursor-pointer bg-white dark:bg-[#152932] p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#F3F1EC] dark:bg-[#203A43] text-[#0F2027] dark:text-teal-300 flex items-center justify-center mb-5 group-hover:bg-[#0F2027] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#0F2027] transition-colors duration-300 shadow-sm">
                  {getIcon(srv.iconName)}
                </div>

                <h3 className="font-serif text-lg font-bold text-[#0F2027] dark:text-white mb-2 group-hover:text-[#2C5364] dark:group-hover:text-teal-300 transition-colors">
                  {srv.title}
                </h3>

                <p className="text-xs text-gray-500 dark:text-gray-400 font-light leading-relaxed line-clamp-3 mb-4">
                  {srv.description}
                </p>
              </div>

              <div className="flex items-center text-xs font-semibold text-[#2C5364] dark:text-teal-400 group-hover:translate-x-1 transition-transform">
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detail Modal */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white dark:bg-[#152932] rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-gray-200 dark:border-white/10 relative text-left"
              >
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="w-14 h-14 rounded-2xl bg-[#0F2027] text-white dark:bg-white dark:text-[#0F2027] flex items-center justify-center mb-6 shadow-md">
                  {getIcon(selectedService.iconName)}
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#0F2027] dark:text-white mb-3">
                  {selectedService.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6 font-light">
                  {selectedService.description}
                </p>

                <h4 className="text-xs font-semibold text-[#0F2027] dark:text-white uppercase tracking-wider mb-3">
                  Service Standards & Inclusions
                </h4>

                <div className="space-y-2.5 mb-8">
                  {selectedService.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-center text-xs text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => {
                    setSelectedService(null);
                    onOpenBookModal();
                  }}
                  className="w-full py-3.5 text-xs font-semibold tracking-wider text-white uppercase bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Consultation for {selectedService.title}</span>
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
