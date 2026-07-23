import React from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  Eye,
  Users,
  Palette,
  Ruler,
  Headphones,
  Wrench,
  TrendingUp,
  Award
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Premium Imported Materials',
      description: 'Exclusive distributions of high-grade European fabrics, authentic Belgian linen, Hertex voiles, and UV-resistant wallpapers.'
    },
    {
      icon: Eye,
      title: 'Attention To Detail',
      description: 'From blind-stitched hems to weighted corner slugs and steamed pleat alignments, every millimeter is refined.'
    },
    {
      icon: Users,
      title: 'Professional Team',
      description: 'Experienced master tailors, certified Somfy motor technicians, and dedicated interior stylists with years of local expertise.'
    },
    {
      icon: Palette,
      title: 'Bespoke Designs',
      description: 'Custom tailored solutions designed around your exact wall dimensions, furniture colors, and architectural orientation.'
    },
    {
      icon: Ruler,
      title: 'Custom Measurements',
      description: 'Laser distance site surveys ensuring zero-gap fits for ceiling recessed wave tracks and architectural cassette blinds.'
    },
    {
      icon: Headphones,
      title: 'After Sales Support',
      description: 'Comprehensive warranty on motorised track systems, fabric integrity guarantees, and post-installation steam checks.'
    },
    {
      icon: Wrench,
      title: 'Expert Installation',
      description: 'Clean, dust-free installation handling concrete, drywall headers, double-volume heights, and automated wiring.'
    },
    {
      icon: TrendingUp,
      title: 'Modern Interior Trends',
      description: 'Bringing global architectural trends — S-fold wave drapes, motorized smart home integration, and textured grasscloths — to Zimbabwe.'
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-[#FAF9F6] dark:bg-[#0F2027] transition-colors duration-300 relative overflow-hidden">
      
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#F3F1EC]/50 dark:via-[#152932]/50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#2C5364] dark:text-teal-400 mb-2">
            <Award className="w-4 h-4" />
            <span>The Chic Interiors Standard</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F2027] dark:text-white tracking-tight mb-4">
            Why Choose Chic Interiors
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            We are dedicated to building long-term trust through exceptional workmanship, world-class imported textiles, and flawless white-glove installation.
          </p>
        </motion.div>

        {/* 8 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className="bg-white dark:bg-[#152932] p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-white/10 relative group"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#F3F1EC] dark:bg-[#203A43] text-[#0F2027] dark:text-teal-300 flex items-center justify-center mb-6 group-hover:bg-[#0F2027] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#0F2027] transition-colors duration-300 shadow-sm">
                  <IconComp className="w-6 h-6" />
                </div>

                <h3 className="font-serif text-xl font-bold text-[#0F2027] dark:text-white mb-3 group-hover:text-[#2C5364] dark:group-hover:text-teal-300 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-500 dark:text-gray-300 font-light leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
