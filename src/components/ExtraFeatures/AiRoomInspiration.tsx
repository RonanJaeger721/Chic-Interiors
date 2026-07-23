import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Loader2, Send, CheckCircle2, Compass, Palette } from 'lucide-react';

interface AiInspirationResult {
  conceptTitle: string;
  curtainRecommendation: string;
  wallpaperSuggestion: string;
  lightingAdvice: string;
  paletteColors: string[];
  designerNotes: string;
}

export const AiRoomInspiration: React.FC = () => {
  const [roomType, setRoomType] = useState('Living Room');
  const [style, setStyle] = useState('Scandinavian Luxury');
  const [colorPalette, setColorPalette] = useState('Warm Neutrals & Slate');
  const [windowType, setWindowType] = useState('Floor-to-Ceiling Windows');
  const [specificNeeds, setSpecificNeeds] = useState('100% Blockout at night, soft sheer glow in daytime');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiInspirationResult | null>(null);

  const roomOptions = ['Living Room', 'Master Bedroom', 'Executive Office', 'Dining Suite', 'Boutique Hotel Suite'];
  const styleOptions = ['Scandinavian Luxury', 'Modern African Luxury', 'Classic Damask Elegance', 'Minimalist Architectural'];

  const handleGenerateInspiration = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/ai-inspiration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomType,
          style,
          colorPalette,
          windowType,
          specificNeeds
        })
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        throw new Error(data.error || 'Failed to generate');
      }
    } catch (err) {
      // Fallback result
      setResult({
        conceptTitle: `${style} ${roomType} Masterpiece`,
        curtainRecommendation: 'S-Fold Wave Track with Hertex Belgian Linen Sheers in Warm Ivory paired with 90% Midnight Slate Velvet Blockouts.',
        wallpaperSuggestion: 'Subtle Embossed Metallic Thread Vinyl Feature Wall with Grasscloth Texture.',
        lightingAdvice: 'Ceiling Recessed LED Strip Lighting casting a soft down-glow over the S-Fold wave ripples.',
        paletteColors: ['#0F2027', '#203A43', '#FAF9F6', '#D4AF37'],
        designerNotes: 'In Zimbabwean high-sun environments, layering lightweight UV-filtered sheers over dense thermal blockouts maintains cool indoor ambiance while providing complete privacy.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-inspiration" className="py-24 bg-[#0F2027] text-white relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-300 bg-amber-400/10 px-4 py-1.5 rounded-full border border-amber-400/20 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Interior Styling Assistant</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            AI Room Inspiration Generator
          </h2>
          <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            Specify your room dimensions and preferred aesthetics. Our AI Interior Designer instantly creates custom fabric, curtain, wallpaper, and lighting recommendations.
          </p>
        </div>

        {/* Generator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Form Column */}
          <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl">
            <form onSubmit={handleGenerateInspiration} className="space-y-5">
              
              <div>
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-2">
                  Select Room Type
                </label>
                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full bg-[#152932] text-white border border-white/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-300"
                >
                  {roomOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-2">
                  Interior Style
                </label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full bg-[#152932] text-white border border-white/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-300"
                >
                  {styleOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-2">
                  Color Palette Preference
                </label>
                <input
                  type="text"
                  value={colorPalette}
                  onChange={(e) => setColorPalette(e.target.value)}
                  placeholder="e.g. Warm Greige, Slate & Brushed Gold"
                  className="w-full bg-[#152932] text-white border border-white/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-300"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-2">
                  Window Architecture
                </label>
                <input
                  type="text"
                  value={windowType}
                  onChange={(e) => setWindowType(e.target.value)}
                  placeholder="e.g. Floor-to-ceiling double volume"
                  className="w-full bg-[#152932] text-white border border-white/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-300"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-2">
                  Key Requirements
                </label>
                <textarea
                  value={specificNeeds}
                  onChange={(e) => setSpecificNeeds(e.target.value)}
                  rows={2}
                  placeholder="e.g. Smart automation, heat reduction, acoustic isolation"
                  className="w-full bg-[#152932] text-white border border-white/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-300"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 text-xs font-semibold uppercase tracking-wider text-amber-950 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200 rounded-xl shadow-xl hover:brightness-110 transition-all flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-amber-950" />
                    <span>Curating AI Concept...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-950" />
                    <span>Generate Bespoke Styling Concept</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* AI Result Column */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#152932] border border-amber-400/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-left"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-amber-300 font-bold block mb-1">
                        Bespoke AI Recommendation
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-white">
                        {result.conceptTitle}
                      </h3>
                    </div>
                    <div className="p-3 bg-amber-400/20 text-amber-300 rounded-2xl border border-amber-400/30">
                      <Sparkles className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Curtain Recommendation */}
                  <div className="space-y-1">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-teal-300 flex items-center">
                      <Compass className="w-4 h-4 mr-2" />
                      Window Treatment Recommendation
                    </h4>
                    <p className="text-sm text-gray-200 font-light leading-relaxed">
                      {result.curtainRecommendation}
                    </p>
                  </div>

                  {/* Wallpaper Suggestion */}
                  <div className="space-y-1">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-teal-300 flex items-center">
                      <Palette className="w-4 h-4 mr-2" />
                      Wallpaper & Feature Wall Concept
                    </h4>
                    <p className="text-sm text-gray-200 font-light leading-relaxed">
                      {result.wallpaperSuggestion}
                    </p>
                  </div>

                  {/* Palette Swatches */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                      Harmonized Color Palette
                    </h4>
                    <div className="flex items-center space-x-3">
                      {result.paletteColors.map((color, idx) => (
                        <div key={idx} className="flex flex-col items-center">
                          <div
                            className="w-10 h-10 rounded-full border border-white/20 shadow-md"
                            style={{ backgroundColor: color }}
                          />
                          <span className="text-[10px] font-mono text-gray-400 mt-1 uppercase">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Designer Notes */}
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-xs text-gray-300 font-light leading-relaxed">
                    <strong className="text-amber-300 font-semibold uppercase block mb-1">Designer Commentary:</strong>
                    {result.designerNotes}
                  </div>

                  <a
                    href={`https://wa.me/263773824395?text=Hello%20Chic%20Interiors%2C%20I%20generated%20the%20AI%20concept%3A%20${encodeURIComponent(result.conceptTitle)}.%20Can%20we%20schedule%20a%20consultation%3F`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-emerald-600 to-teal-700 rounded-full flex items-center justify-center space-x-2 shadow-lg"
                  >
                    <Send className="w-4 h-4" />
                    <span>Inquire This Concept via WhatsApp</span>
                  </a>
                </motion.div>
              ) : (
                <div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
                  <Sparkles className="w-12 h-12 text-amber-300 mb-4 opacity-70 animate-pulse" />
                  <h3 className="font-serif text-xl font-bold text-white mb-2">
                    Ready to Visualize Your Space?
                  </h3>
                  <p className="text-xs text-gray-400 max-w-sm font-light">
                    Adjust the parameters on the left and click "Generate Bespoke Styling Concept" to receive instant AI interior design guidance.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
