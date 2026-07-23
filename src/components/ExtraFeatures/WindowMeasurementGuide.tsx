import React, { useState } from 'react';
import { Ruler, Calculator, CheckCircle2, FileText, Info } from 'lucide-react';

export const WindowMeasurementGuide: React.FC = () => {
  const [widthCm, setWidthCm] = useState<number>(300);
  const [dropCm, setDropCm] = useState<number>(270);
  const [headingStyle, setHeadingStyle] = useState<'wave' | 'pinch' | 'roller'>('wave');

  // Calculate estimated fabric fullness and track length
  const fullnessRatio = headingStyle === 'wave' ? 2.2 : headingStyle === 'pinch' ? 2.0 : 1.0;
  const totalFabricWidthMeters = ((widthCm * fullnessRatio) / 100).toFixed(2);

  return (
    <section id="measurement-guide" className="py-24 bg-[#FAF9F6] dark:bg-[#0F2027] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2C5364] dark:text-teal-400 mb-2">
            <Ruler className="w-4 h-4" />
            <span>Site Precision</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0F2027] dark:text-white tracking-tight mb-4">
            Window Measurement Guide
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            While Chic Interiors provides complimentary laser site measurements for all consultations in Harare, use our calculator to estimate fabric fullness and track dimensions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Steps Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            <div className="bg-white dark:bg-[#152932] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/10 flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-[#0F2027] text-white dark:bg-white dark:text-[#0F2027] font-bold text-sm flex items-center justify-center shrink-0">
                1
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0F2027] dark:text-white mb-1">
                  Measure Track or Pole Width
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-300 font-light leading-relaxed">
                  For wall-to-wall installations, measure the entire room recess width. For standalone windows, add 20cm–30cm overlap on each side so curtains stack neatly away from the glass.
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-[#152932] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/10 flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-[#0F2027] text-white dark:bg-white dark:text-[#0F2027] font-bold text-sm flex items-center justify-center shrink-0">
                2
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0F2027] dark:text-white mb-1">
                  Measure Floor Drop Height
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-300 font-light leading-relaxed">
                  Measure from the top of your track (or ceiling recess channel) down to 1cm–1.5cm above the floor surface for a crisp hover, or add +5cm for a romantic luxury fabric pool.
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-[#152932] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/10 flex items-start space-x-4">
              <div className="w-8 h-8 rounded-full bg-[#0F2027] text-white dark:bg-white dark:text-[#0F2027] font-bold text-sm flex items-center justify-center shrink-0">
                3
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0F2027] dark:text-white mb-1">
                  Recess & Ceiling Channel Depth
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-300 font-light leading-relaxed">
                  For double wave tracks (Sheer + Blockout), ensure a minimum ceiling recess channel depth of 18cm–22cm so the S-fold ripples glide without friction.
                </p>
              </div>
            </div>

          </div>

          {/* Interactive Estimator Calculator */}
          <div className="lg:col-span-5 bg-white dark:bg-[#0F2027] rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-200 dark:border-white/10 text-left">
            <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-[#2C5364] dark:text-teal-400 mb-4">
              <Calculator className="w-4 h-4" />
              <span>Fabric & Track Estimator</span>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">
                  Track Width (cm)
                </label>
                <input
                  type="number"
                  value={widthCm}
                  onChange={(e) => setWidthCm(Number(e.target.value))}
                  className="w-full bg-[#FAF9F6] dark:bg-[#152932] border border-gray-300 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm text-[#0F2027] dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">
                  Floor Drop Height (cm)
                </label>
                <input
                  type="number"
                  value={dropCm}
                  onChange={(e) => setDropCm(Number(e.target.value))}
                  className="w-full bg-[#FAF9F6] dark:bg-[#152932] border border-gray-300 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm text-[#0F2027] dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 block mb-1">
                  Curtain Heading Style
                </label>
                <select
                  value={headingStyle}
                  onChange={(e) => setHeadingStyle(e.target.value as any)}
                  className="w-full bg-[#FAF9F6] dark:bg-[#152932] border border-gray-300 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm text-[#0F2027] dark:text-white"
                >
                  <option value="wave">S-Fold Wave Ripple (220% Fullness)</option>
                  <option value="pinch">Triple Pinch Pleat (200% Fullness)</option>
                  <option value="roller">Roller Blind Flat Panel (100% Flat)</option>
                </select>
              </div>
            </div>

            {/* Calculated Output Card */}
            <div className="p-4 bg-[#F3F1EC] dark:bg-[#152932] rounded-2xl border border-gray-200 dark:border-white/10 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 dark:text-gray-400">Heading Fullness Ratio:</span>
                <span className="font-bold text-[#0F2027] dark:text-white">{fullnessRatio * 100}%</span>
              </div>

              <div className="flex justify-between items-center text-xs pt-2 border-t border-gray-200 dark:border-white/10">
                <span className="text-gray-500 dark:text-gray-400">Total Ungathered Fabric Width:</span>
                <span className="font-bold text-amber-600 dark:text-amber-300 text-sm">~{totalFabricWidthMeters} meters</span>
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 dark:text-gray-400">Custom Finished Drop:</span>
                <span className="font-bold text-[#0F2027] dark:text-white">{dropCm} cm</span>
              </div>
            </div>

            <p className="text-[11px] text-gray-400 mt-4 font-light italic flex items-center">
              <Info className="w-3.5 h-3.5 mr-1 shrink-0 text-teal-500" />
              Note: Chic Interiors master installers confirm all measurements on-site prior to tailoring.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
