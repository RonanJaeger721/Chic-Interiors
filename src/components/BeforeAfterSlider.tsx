import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BEFORE_AFTER_ITEMS } from '../data/mockData';
import { MapPin, Sliders } from 'lucide-react';

export const BeforeAfterSlider: React.FC = () => {
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);

  const currentItem = BEFORE_AFTER_ITEMS[activeItemIndex];

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    if (position >= 0 && position <= 100) {
      setSliderPosition(position);
    }
  };

  return (
    <section id="before-after" className="py-24 bg-[#F3F1EC] dark:bg-[#152932] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2C5364] dark:text-teal-400 block mb-2">
            Visual Proof
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F2027] dark:text-white tracking-tight mb-4">
            Before & After Transformations
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            Drag the slider horizontally to reveal how professional curtains, custom wallpaper, and precision blinds transform everyday spaces into luxury havens.
          </p>
        </div>

        {/* Project Selector Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-3 mb-10">
          {BEFORE_AFTER_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveItemIndex(idx);
                setSliderPosition(50);
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                activeItemIndex === idx
                  ? 'bg-[#0F2027] text-white shadow-lg dark:bg-white dark:text-[#0F2027] scale-105'
                  : 'bg-white/80 dark:bg-white/10 text-gray-700 dark:text-gray-300 hover:bg-white border border-gray-200 dark:border-white/10'
              }`}
            >
              {item.category}
            </button>
          ))}
        </div>

        {/* Draggable Slider Container */}
        <div className="max-w-5xl mx-auto bg-white dark:bg-[#0F2027] rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-200 dark:border-white/10">
          
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2 text-xs font-semibold text-[#2C5364] dark:text-teal-400 uppercase tracking-widest mb-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{currentItem.location}</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#0F2027] dark:text-white">
                {currentItem.title}
              </h3>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md font-light">
              {currentItem.description}
            </p>
          </div>

          {/* Interactive Image Container */}
          <div
            onMouseMove={handleSliderMove}
            onTouchMove={handleSliderMove}
            className="relative h-[380px] sm:h-[500px] w-full rounded-2xl overflow-hidden select-none cursor-ew-resize shadow-inner border border-gray-200 dark:border-white/10"
          >
            {/* After Image (Background Layer) */}
            <img
              src={currentItem.afterImage}
              alt="After Transformation — Chic Interiors"
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 bg-emerald-600/90 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-md z-10">
              AFTER CHIC INTERIORS
            </div>

            {/* Before Image (Clipped Layer) */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={currentItem.beforeImage}
                alt="Before Transformation"
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ width: '100%', height: '100%' }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-black/70 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full backdrop-blur-md shadow-md">
                BEFORE
              </div>
            </div>

            {/* Divider Handle Line */}
            <div
              className="absolute inset-y-0 w-1 bg-white shadow-[0_0_15px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[#0F2027] shadow-2xl flex items-center justify-center border-2 border-[#0F2027]">
                <Sliders className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="mt-4 text-center text-xs text-gray-400 font-light italic">
            💡 Tip: Move your cursor or touch and drag across the image to interactively compare before and after.
          </div>

        </div>

      </div>
    </section>
  );
};
