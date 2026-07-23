import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FEATURED_COLLECTIONS } from '../data/mockData';
import { CollectionItem } from '../types';
import { Sparkles, ArrowUpRight, Check, X, Calendar, Layers } from 'lucide-react';

interface FeaturedCollectionsProps {
  onOpenBookModal: () => void;
}

export const FeaturedCollections: React.FC<FeaturedCollectionsProps> = ({ onOpenBookModal }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Collections' },
    { id: 'curtains', label: 'Curtains & Drapes' },
    { id: 'blinds', label: 'Blinds' },
    { id: 'wallpapers', label: 'Wallpapers' },
    { id: 'motorised', label: 'Motorised Systems' },
    { id: 'hardware', label: 'Tracks & Hardware' }
  ];

  const filteredItems = activeCategory === 'all'
    ? FEATURED_COLLECTIONS
    : FEATURED_COLLECTIONS.filter(item => item.category === activeCategory);

  return (
    <section id="collections" className="py-24 bg-[#F3F1EC] dark:bg-[#152932] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2C5364] dark:text-teal-400 block mb-2">
            Curated Elegance
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F2027] dark:text-white tracking-tight mb-4">
            Featured Collections
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            Explore our signature range of custom wave curtains, blockouts, imported voiles, precision architectural blinds, wallpapers, and automated track solutions.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-[#0F2027] text-white shadow-lg dark:bg-white dark:text-[#0F2027] scale-105'
                  : 'bg-white/80 dark:bg-white/10 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-white/20 border border-gray-200 dark:border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Collections Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="group relative bg-white dark:bg-[#0F2027] rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-white/10 flex flex-col justify-between"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative h-72 overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                    {/* Popular Badge */}
                    {item.isPopular && (
                      <div className="absolute top-4 left-4 bg-amber-400 text-amber-950 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-md flex items-center space-x-1">
                        <Sparkles className="w-3 h-3" />
                        <span>Signature Style</span>
                      </div>
                    )}

                    {/* Material Tag */}
                    {item.material && (
                      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-[10px] font-medium tracking-wider uppercase px-3 py-1 rounded-full border border-white/20">
                        {item.material}
                      </div>
                    )}

                    {/* Quick View Button overlay */}
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="absolute bottom-4 right-4 bg-white/90 text-[#0F2027] p-2.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                      title="View Details"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <div className="text-[11px] font-semibold text-[#2C5364] dark:text-teal-400 uppercase tracking-widest mb-1">
                      {item.category}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#0F2027] dark:text-white mb-2 group-hover:text-[#203A43] dark:group-hover:text-teal-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2 mb-4 font-light leading-relaxed">
                      {item.description}
                    </p>

                    {/* Feature Chips */}
                    <div className="space-y-1.5 mb-4">
                      {item.features.slice(0, 3).map((feat, i) => (
                        <div key={i} className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                          <Check className="w-3.5 h-3.5 text-teal-500 mr-1.5 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 pb-6 pt-2 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#203A43] dark:text-amber-300">
                    {item.priceRange || 'Custom Specification'}
                  </span>

                  <button
                    onClick={() => setSelectedItem(item)}
                    className="text-xs font-semibold text-[#0F2027] dark:text-white hover:text-teal-600 dark:hover:text-teal-300 flex items-center transition-colors"
                  >
                    <span>Inquire Style</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Quick View Detail Modal */}
        <AnimatePresence>
          {selectedItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-white dark:bg-[#0F2027] rounded-3xl overflow-hidden max-w-2xl w-full shadow-2xl border border-gray-200 dark:border-white/10 relative text-left"
              >
                {/* Modal Close Button */}
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Header Image */}
                <div className="relative h-64 sm:h-80 overflow-hidden">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold block mb-1">
                      {selectedItem.category}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                      {selectedItem.title}
                    </h3>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-6 sm:p-8">
                  <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
                    {selectedItem.description}
                  </p>

                  <h4 className="text-xs font-semibold text-[#0F2027] dark:text-white uppercase tracking-wider mb-3 flex items-center">
                    <Layers className="w-4 h-4 mr-2 text-teal-500" />
                    Key Craftsmanship Highlights
                  </h4>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                    {selectedItem.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center text-xs text-gray-700 dark:text-gray-300">
                        <Check className="w-4 h-4 text-emerald-500 mr-2 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-100 dark:border-white/10">
                    <div>
                      <span className="text-xs text-gray-500 dark:text-gray-400 block">Pricing / Quote</span>
                      <span className="text-sm font-bold text-[#0F2027] dark:text-amber-300">
                        {selectedItem.priceRange || 'Bespoke Measurement'}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedItem(null);
                        onOpenBookModal();
                      }}
                      className="w-full sm:w-auto px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center"
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      Book Site Consultation
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
