import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Layers, HelpCircle, Ruler, SlidersHorizontal, Eye, Grid } from 'lucide-react';
import { AiRoomInspiration } from './ExtraFeatures/AiRoomInspiration';
import { FabricFinder } from './ExtraFeatures/FabricFinder';
import { CurtainQuiz } from './ExtraFeatures/CurtainQuiz';
import { WindowMeasurementGuide } from './ExtraFeatures/WindowMeasurementGuide';
import { CurtainComparison } from './ExtraFeatures/CurtainComparison';
import { MoodboardsSection } from './ExtraFeatures/MoodboardsSection';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface DesignStudioProps {
  onOpenBookModal: () => void;
}

export const DesignStudio: React.FC<DesignStudioProps> = ({ onOpenBookModal }) => {
  const [activeTab, setActiveTab] = useState<'ai' | 'fabrics' | 'quiz' | 'measure' | 'beforeafter' | 'moodboards' | 'compare'>('ai');

  const studioTabs = [
    { id: 'ai', label: 'AI Room Stylist', icon: Sparkles },
    { id: 'fabrics', label: 'Fabric Swatches', icon: Layers },
    { id: 'quiz', label: 'Style Match Quiz', icon: HelpCircle },
    { id: 'measure', label: 'Measurement Estimator', icon: Ruler },
    { id: 'beforeafter', label: 'Before & After', icon: Eye },
    { id: 'moodboards', label: 'Mood Boards', icon: Grid },
    { id: 'compare', label: 'Specs Comparison', icon: SlidersHorizontal }
  ];

  return (
    <section id="design-studio" className="py-20 bg-[#F3F1EC] dark:bg-[#152932] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2C5364] dark:text-teal-400 block mb-2">
            Interactive Atelier
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2027] dark:text-white tracking-tight mb-3">
            Chic Design Studio & Tools
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
            Explore AI styling recommendations, sample imported fabric textures, estimate window specifications, or take our quick curtain match quiz.
          </p>
        </motion.div>

        {/* Tab Navigation Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mb-10"
        >
          {studioTabs.map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center space-x-2 ${
                  isActive
                    ? 'bg-[#0F2027] text-white shadow-lg dark:bg-white dark:text-[#0F2027] scale-105'
                    : 'bg-white/80 dark:bg-white/10 text-gray-700 dark:text-gray-300 hover:bg-white border border-gray-200 dark:border-white/10'
                }`}
              >
                <IconComp className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300 dark:text-amber-600' : 'text-gray-500 dark:text-gray-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Tab Content Box */}
        <div className="bg-white dark:bg-[#0F2027] rounded-3xl p-2 sm:p-6 shadow-xl border border-gray-200/80 dark:border-white/10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'ai' && <AiRoomInspiration />}
              {activeTab === 'fabrics' && <FabricFinder />}
              {activeTab === 'quiz' && <CurtainQuiz onOpenBookModal={onOpenBookModal} />}
              {activeTab === 'measure' && <WindowMeasurementGuide />}
              {activeTab === 'beforeafter' && <BeforeAfterSlider />}
              {activeTab === 'moodboards' && <MoodboardsSection />}
              {activeTab === 'compare' && <CurtainComparison />}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
