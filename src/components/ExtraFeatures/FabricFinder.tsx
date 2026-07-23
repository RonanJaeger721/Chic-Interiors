import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FABRICS_CATALOGUE } from '../../data/mockData';
import { Layers, Check } from 'lucide-react';

export const FabricFinder: React.FC = () => {
  const [selectedMaterial, setSelectedMaterial] = useState<string>('All');

  const materials = ['All', 'Linen', 'Velvet', 'Jacquard'];

  const filteredFabrics = selectedMaterial === 'All'
    ? FABRICS_CATALOGUE
    : FABRICS_CATALOGUE.filter(f => f.material === selectedMaterial);

  return (
    <section id="fabric-finder" className="py-24 bg-[#FAF9F6] dark:bg-[#0F2027] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2C5364] dark:text-teal-400 block mb-2">
            Textile Swatches
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F2027] dark:text-white tracking-tight mb-4">
            Interactive Fabric Finder
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            Browse our imported Hertex, Belgian, and Stoff textile swatches by weave material, transparency level, and luxury finish.
          </p>
        </div>

        {/* Material Filter Tabs */}
        <div className="flex justify-center space-x-3 mb-10">
          {materials.map((mat) => (
            <button
              key={mat}
              onClick={() => setSelectedMaterial(mat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedMaterial === mat
                  ? 'bg-[#0F2027] text-white dark:bg-white dark:text-[#0F2027] shadow-lg scale-105'
                  : 'bg-white dark:bg-white/10 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-white/10'
              }`}
            >
              {mat}
            </button>
          ))}
        </div>

        {/* Fabrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence>
            {filteredFabrics.map((fab) => (
              <motion.div
                key={fab.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-white dark:bg-[#152932] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 dark:border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-60 overflow-hidden bg-gray-100">
                    <img
                      src={fab.image}
                      alt={fab.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-black/70 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full backdrop-blur-md">
                      {fab.brand}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-lg font-bold text-[#0F2027] dark:text-white mb-2">
                      {fab.name}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-light mb-4 leading-relaxed">
                      {fab.description}
                    </p>

                    <div className="space-y-2 text-xs text-gray-600 dark:text-gray-300 pt-3 border-t border-gray-100 dark:border-white/10">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Opacity:</span>
                        <span className="font-semibold text-[#203A43] dark:text-teal-300">{fab.transparency}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Finish:</span>
                        <span className="font-semibold">{fab.finish}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Usage:</span>
                        <span className="font-semibold">{fab.usage}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Color Swatch Indicators */}
                <div className="px-6 pb-6 pt-2">
                  <span className="text-[10px] uppercase font-semibold text-gray-400 block mb-2">Available Tones</span>
                  <div className="flex flex-wrap gap-1.5">
                    {fab.colors.map((c, i) => (
                      <span key={i} className="text-[10px] bg-[#F3F1EC] dark:bg-white/10 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded-full">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
