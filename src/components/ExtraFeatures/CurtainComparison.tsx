import React from 'react';
import { CURTAIN_COMPARISON_SPECS } from '../../data/mockData';
import { Star, Shield, Sun, Volume2, Sparkles } from 'lucide-react';

export const CurtainComparison: React.FC = () => {
  return (
    <section id="compare" className="py-24 bg-[#FAF9F6] dark:bg-[#0F2027] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#2C5364] dark:text-teal-400 block mb-2">
            Technical Specs
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F2027] dark:text-white tracking-tight mb-4">
            Compare Curtain & System Types
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            Side-by-side technical evaluation of light control, thermal insulation, privacy levels, and ideal room applications.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse bg-white dark:bg-[#152932] rounded-3xl overflow-hidden shadow-xl border border-gray-200 dark:border-white/10 min-w-[700px]">
            <thead>
              <tr className="bg-[#0F2027] text-white">
                <th className="p-5 font-serif text-sm font-bold w-1/4">Feature / Specification</th>
                {CURTAIN_COMPARISON_SPECS.map(spec => (
                  <th key={spec.id} className="p-5 font-serif text-sm font-bold w-1/4 border-l border-white/10">
                    {spec.type}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/10 text-xs text-gray-700 dark:text-gray-300">
              {/* Light Control */}
              <tr>
                <td className="p-5 font-semibold text-[#0F2027] dark:text-white bg-[#FAF9F6] dark:bg-[#0F2027]/50">
                  <div className="flex items-center space-x-2">
                    <Sun className="w-4 h-4 text-amber-500" />
                    <span>Light Control</span>
                  </div>
                </td>
                {CURTAIN_COMPARISON_SPECS.map(spec => (
                  <td key={spec.id} className="p-5 border-l border-gray-100 dark:border-white/5 font-light">
                    {spec.lightControl}
                  </td>
                ))}
              </tr>

              {/* Thermal Insulation */}
              <tr>
                <td className="p-5 font-semibold text-[#0F2027] dark:text-white bg-[#FAF9F6] dark:bg-[#0F2027]/50">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-teal-500" />
                    <span>Thermal Insulation</span>
                  </div>
                </td>
                {CURTAIN_COMPARISON_SPECS.map(spec => (
                  <td key={spec.id} className="p-5 border-l border-gray-100 dark:border-white/5 font-light">
                    {spec.thermalInsulation}
                  </td>
                ))}
              </tr>

              {/* Privacy Level */}
              <tr>
                <td className="p-5 font-semibold text-[#0F2027] dark:text-white bg-[#FAF9F6] dark:bg-[#0F2027]/50">
                  Privacy Level
                </td>
                {CURTAIN_COMPARISON_SPECS.map(spec => (
                  <td key={spec.id} className="p-5 border-l border-gray-100 dark:border-white/5 font-light">
                    {spec.privacyLevel}
                  </td>
                ))}
              </tr>

              {/* Best Suited For */}
              <tr>
                <td className="p-5 font-semibold text-[#0F2027] dark:text-white bg-[#FAF9F6] dark:bg-[#0F2027]/50">
                  Best Suited For
                </td>
                {CURTAIN_COMPARISON_SPECS.map(spec => (
                  <td key={spec.id} className="p-5 border-l border-gray-100 dark:border-white/5 font-light">
                    {spec.bestSuitedFor}
                  </td>
                ))}
              </tr>

              {/* Aesthetic Score */}
              <tr>
                <td className="p-5 font-semibold text-[#0F2027] dark:text-white bg-[#FAF9F6] dark:bg-[#0F2027]/50">
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span>Aesthetic Score</span>
                  </div>
                </td>
                {CURTAIN_COMPARISON_SPECS.map(spec => (
                  <td key={spec.id} className="p-5 border-l border-gray-100 dark:border-white/5 font-bold text-[#0F2027] dark:text-amber-300">
                    {spec.aestheticScore} / 10
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
};
