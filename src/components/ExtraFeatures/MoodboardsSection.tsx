import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MOODBOARD_COLLECTION } from '../../data/mockData';
import { Heart, Bookmark, Sparkles, Layers } from 'lucide-react';

export const MoodboardsSection: React.FC = () => {
  const [likesMap, setLikesMap] = useState<{ [id: string]: number }>({
    'mb-1': 142,
    'mb-2': 189
  });
  const [savedMap, setSavedMap] = useState<{ [id: string]: boolean }>({});

  const toggleLike = (id: string) => {
    setLikesMap(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const toggleSave = (id: string) => {
    setSavedMap(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="moodboards" className="py-24 bg-[#F3F1EC] dark:bg-[#152932] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2C5364] dark:text-teal-400 block mb-2">
            Pinterest-Style Styling Boards
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F2027] dark:text-white tracking-tight mb-4">
            Interior Mood Boards
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            Explore curated design palettes matching window drapes, wallpaper textures, timber finishes, and metallic hardware.
          </p>
        </div>

        {/* Moodboards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {MOODBOARD_COLLECTION.map((board) => (
            <motion.div
              key={board.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-[#0F2027] rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 dark:border-white/10 flex flex-col justify-between"
            >
              <div>
                {/* Board Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#2C5364] dark:text-teal-400">
                      {board.roomType} • {board.style}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#0F2027] dark:text-white">
                      {board.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => toggleSave(board.id)}
                    className={`p-2.5 rounded-full border transition-all ${
                      savedMap[board.id]
                        ? 'bg-amber-400 text-amber-950 border-amber-400'
                        : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-white/10'
                    }`}
                    title={savedMap[board.id] ? 'Saved to Moodboard' : 'Save to Moodboard'}
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>

                {/* Imagery Layout (1 Hero + 3 Swatches) */}
                <div className="grid grid-cols-12 gap-3 mb-6">
                  <div className="col-span-8 h-64 sm:h-72 rounded-2xl overflow-hidden">
                    <img src={board.heroImage} alt={board.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                  </div>
                  <div className="col-span-4 flex flex-col gap-2">
                    {board.swatchImages.map((swatch, idx) => (
                      <div key={idx} className="h-20 sm:h-22 rounded-xl overflow-hidden bg-gray-100">
                        <img src={swatch} alt={`Swatch ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {board.tags.map((tag, i) => (
                    <span key={i} className="text-xs bg-[#F3F1EC] dark:bg-white/10 text-gray-700 dark:text-gray-200 px-3 py-1 rounded-full font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Board Footer */}
              <div className="pt-4 border-t border-gray-100 dark:border-white/10 flex items-center justify-between text-xs">
                <button
                  onClick={() => toggleLike(board.id)}
                  className="flex items-center space-x-1.5 text-rose-500 hover:scale-105 transition-transform"
                >
                  <Heart className="w-4 h-4 fill-rose-500" />
                  <span className="font-bold text-[#0F2027] dark:text-white">{likesMap[board.id] || 0} Likes</span>
                </button>

                <span className="text-gray-400 italic font-light">Curated by Chic Interiors Studio</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
