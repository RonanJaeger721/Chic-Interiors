import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem } from '../types';
import { Maximize2, MapPin, X, Calendar, ArrowUpRight } from 'lucide-react';

interface PhotoGalleryProps {
  onOpenBookModal: () => void;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ onOpenBookModal }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Living Rooms', 'Bedrooms', 'Offices', 'Curtains', 'Blinds', 'Wallpaper'];

  const filteredGallery = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-[#F3F1EC] dark:bg-[#152932] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2C5364] dark:text-teal-400 block mb-2">
            Visual Inspiration
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F2027] dark:text-white tracking-tight mb-4">
            Curated Gallery
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            Browse high-resolution photographs of our completed wave curtain fittings, custom wallpapers, and architectural blinds across Harare.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-[#0F2027] text-white shadow-lg dark:bg-white dark:text-[#0F2027] scale-105'
                  : 'bg-white/80 dark:bg-white/10 text-gray-700 dark:text-gray-300 hover:bg-white border border-gray-200 dark:border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry Image Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredGallery.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => setActiveLightboxItem(item)}
                className="break-inside-avoid relative rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer group border border-gray-100 dark:border-white/10"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between text-white">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] uppercase tracking-widest bg-amber-400 text-amber-950 px-2.5 py-1 rounded-full font-bold">
                      {item.category}
                    </span>
                    <div className="p-2 bg-white/20 rounded-full backdrop-blur-md">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-lg font-bold mb-1">
                      {item.title}
                    </h3>
                    {item.location && (
                      <div className="flex items-center text-xs text-gray-300">
                        <MapPin className="w-3 h-3 mr-1 text-teal-300" />
                        <span>{item.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeLightboxItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-[#0F2027] text-white rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl border border-white/10 relative text-left"
              >
                <button
                  onClick={() => setActiveLightboxItem(null)}
                  className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                  <div className="md:col-span-8 relative h-80 sm:h-[480px] bg-black">
                    <img
                      src={activeLightboxItem.image}
                      alt={activeLightboxItem.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="md:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-[#152932]">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold block mb-2">
                        {activeLightboxItem.category}
                      </span>
                      <h3 className="font-serif text-2xl font-bold mb-4">
                        {activeLightboxItem.title}
                      </h3>
                      <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed mb-6">
                        {activeLightboxItem.description}
                      </p>
                      {activeLightboxItem.location && (
                        <div className="flex items-center text-xs text-gray-400 mb-6">
                          <MapPin className="w-4 h-4 mr-1.5 text-teal-400" />
                          <span>Installed at {activeLightboxItem.location}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-6 border-t border-white/10 space-y-3">
                      <button
                        onClick={() => {
                          setActiveLightboxItem(null);
                          onOpenBookModal();
                        }}
                        className="w-full py-3.5 text-xs font-semibold tracking-wider uppercase text-white bg-gradient-to-r from-teal-600 to-[#2C5364] rounded-full shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center"
                      >
                        <Calendar className="w-4 h-4 mr-2 text-amber-300" />
                        Book Similar Installation
                      </button>
                    </div>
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
