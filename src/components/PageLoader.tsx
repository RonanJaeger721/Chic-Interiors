import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const PageLoader: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed inset-0 z-50 bg-[#0F2027] text-white flex flex-col items-center justify-center pointer-events-none"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center space-y-4"
        >
          <div className="w-16 h-16 rounded-full bg-white text-[#0F2027] font-serif font-bold flex items-center justify-center text-2xl shadow-2xl border-2 border-amber-300/40">
            CI
          </div>
          <div className="text-center">
            <h1 className="font-serif text-2xl font-bold tracking-tight">Chic Interiors</h1>
            <p className="text-[10px] text-amber-300 uppercase tracking-[0.3em] font-mono mt-1">
              HARARE • ZIMBABWE
            </p>
          </div>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-300 to-transparent animate-pulse mt-2" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
