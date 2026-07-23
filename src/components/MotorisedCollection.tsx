import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, Wifi, VolumeX, ShieldCheck, Play, Pause, Calendar, Smartphone, Sparkles } from 'lucide-react';

interface MotorisedCollectionProps {
  onOpenBookModal: () => void;
}

export const MotorisedCollection: React.FC<MotorisedCollectionProps> = ({ onOpenBookModal }) => {
  const [curtainOpen, setCurtainOpen] = useState(false);

  return (
    <section id="motorised" className="py-24 bg-[#0F2027] text-white relative overflow-hidden">
      {/* Background Subtle Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#2C5364]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.25em] text-teal-400 mb-3 bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
            <Cpu className="w-3.5 h-3.5 text-teal-300" />
            <span>Smart Automation</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Motorised Systems Collection
          </h2>
          <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed">
            Experience the pinnacle of convenience with quiet motorized wave tracks and roller blinds, controllable via smartphone, handheld remote, or voice command.
          </p>
        </motion.div>

        {/* Main Content Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Interactive Cinematic Visual Container */}
          <div className="lg:col-span-7 relative group rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black">
            <div className="relative h-[420px] sm:h-[500px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85"
                alt="Motorised Wave Curtains — Chic Interiors"
                className={`w-full h-full object-cover transition-transform duration-1000 ${
                  curtainOpen ? 'scale-110 brightness-110' : 'scale-100 brightness-90'
                }`}
                referrerPolicy="no-referrer"
              />

              {/* Simulated Curtain Overlay Sliding Effect */}
              <motion.div
                animate={{ width: curtainOpen ? '10%' : '100%' }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
                className="absolute inset-y-0 left-0 bg-[#0F2027]/70 backdrop-blur-xs border-r-2 border-amber-300/60 flex items-center justify-center overflow-hidden"
              >
                <div className="rotate-90 whitespace-nowrap text-[10px] font-mono uppercase tracking-[0.3em] text-amber-200/80">
                  SOMFY MOTORIZED WAVE DRAPE
                </div>
              </motion.div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              {/* Interactive Control Overlay Bar */}
              <div className="absolute bottom-6 left-6 right-6 p-4 glass-card rounded-2xl flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center border border-teal-500/30">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-white">Smart Track Simulation</h4>
                    <p className="text-[11px] text-gray-300">
                      Status: <span className="text-amber-300 font-mono">{curtainOpen ? 'OPEN (75% Sunlight)' : 'CLOSED (Blockout Engaged)'}</span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setCurtainOpen(!curtainOpen)}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-gradient-to-r from-teal-500 to-[#2C5364] text-white hover:brightness-110 transition-all flex items-center space-x-2 shadow-lg"
                >
                  {curtainOpen ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{curtainOpen ? 'Close Track' : 'Open Track'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Features Column */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6 text-left">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-400">
                Somfy & Tuya Partner
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Whisper-Quiet Precision Automation.
              </h3>
              <p className="text-gray-300 text-sm font-light leading-relaxed">
                Transform your home into an automated sanctuary. Program sunrise opening schedules, shield your furniture from UV heat automatically, and control floor-to-ceiling drapery with a gentle touch or voice command.
              </p>
            </div>

            {/* 4 Feature Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-500/40 transition-colors">
                <div className="flex items-center space-x-3 mb-2">
                  <Wifi className="w-5 h-5 text-teal-400" />
                  <h4 className="text-xs font-semibold uppercase text-white tracking-wider">Remote Controlled</h4>
                </div>
                <p className="text-[11px] text-gray-400">Multi-channel hand remotes and wall mounted touch switches.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-500/40 transition-colors">
                <div className="flex items-center space-x-3 mb-2">
                  <VolumeX className="w-5 h-5 text-teal-400" />
                  <h4 className="text-xs font-semibold uppercase text-white tracking-wider">Silent Motors</h4>
                </div>
                <p className="text-[11px] text-gray-400">Whisper-quiet brushless motors operated under 30 decibels.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-500/40 transition-colors">
                <div className="flex items-center space-x-3 mb-2">
                  <Sparkles className="w-5 h-5 text-teal-400" />
                  <h4 className="text-xs font-semibold uppercase text-white tracking-wider">Luxury Finish</h4>
                </div>
                <p className="text-[11px] text-gray-400">Ceiling recessed tracks with zero exposed wiring or hardware.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-500/40 transition-colors">
                <div className="flex items-center space-x-3 mb-2">
                  <ShieldCheck className="w-5 h-5 text-teal-400" />
                  <h4 className="text-xs font-semibold uppercase text-white tracking-wider">Smart Home Ready</h4>
                </div>
                <p className="text-[11px] text-gray-400">Seamlessly syncs with Google Home, Apple HomeKit & Alexa.</p>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onOpenBookModal}
                className="w-full sm:w-auto px-8 py-4 text-xs font-semibold tracking-wider text-white uppercase bg-gradient-to-r from-teal-600 via-[#203A43] to-[#2C5364] rounded-full shadow-xl hover:scale-105 transition-all flex items-center justify-center space-x-2 border border-white/20"
              >
                <Calendar className="w-4 h-4 text-amber-300" />
                <span>Schedule Smart Automation Consultation</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
