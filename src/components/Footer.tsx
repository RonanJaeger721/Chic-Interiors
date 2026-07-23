import React from 'react';
import { BUSINESS_INFO } from '../data/mockData';
import { ArrowUp, PhoneCall, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F2027] text-white pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10 text-left">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-white text-[#0F2027] font-serif font-bold flex items-center justify-center text-lg">
                CI
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                Chic Interiors
              </span>
            </div>

            <p className="text-xs text-gray-300 font-light leading-relaxed max-w-sm">
              {BUSINESS_INFO.description}
            </p>

            <div className="pt-2 text-xs text-gray-400 space-y-1">
              <div className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-teal-400" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                <span>{BUSINESS_INFO.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-amber-300" />
                <span>{BUSINESS_INFO.email}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-gray-300 font-light">
              <li><a href="#hero" className="hover:text-amber-300 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-amber-300 transition-colors">Every Home Deserves Luxury</a></li>
              <li><a href="#collections" className="hover:text-amber-300 transition-colors">Featured Collections</a></li>
              <li><a href="#services" className="hover:text-amber-300 transition-colors">Our Services</a></li>
              <li><a href="#projects" className="hover:text-amber-300 transition-colors">Premium Showcase</a></li>
              <li><a href="#why-us" className="hover:text-amber-300 transition-colors">Why Choose Us</a></li>
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4">
              Collections
            </h4>
            <ul className="space-y-2 text-xs text-gray-300 font-light">
              <li><a href="#collections" className="hover:text-amber-300 transition-colors">S-Fold Wave Curtains</a></li>
              <li><a href="#collections" className="hover:text-amber-300 transition-colors">70%-90% Blockout Curtains</a></li>
              <li><a href="#collections" className="hover:text-amber-300 transition-colors">Belgian Linen Sheers</a></li>
              <li><a href="#collections" className="hover:text-amber-300 transition-colors">Roller & Venetian Blinds</a></li>
              <li><a href="#collections" className="hover:text-amber-300 transition-colors">Imported Wallpapers</a></li>
              <li><a href="#motorised" className="hover:text-amber-300 transition-colors">Motorised Smart Systems</a></li>
            </ul>
          </div>

          {/* Extra Tools */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider mb-4">
              Studio Tools
            </h4>
            <ul className="space-y-2 text-xs text-gray-300 font-light">
              <li><a href="#ai-inspiration" className="hover:text-amber-300 transition-colors">AI Room Inspiration</a></li>
              <li><a href="#fabric-finder" className="hover:text-amber-300 transition-colors">Fabric Swatch Finder</a></li>
              <li><a href="#curtain-quiz" className="hover:text-amber-300 transition-colors">Curtain Style Quiz</a></li>
              <li><a href="#measurement-guide" className="hover:text-amber-300 transition-colors">Window Measurement Guide</a></li>
              <li><a href="#compare" className="hover:text-amber-300 transition-colors">Compare Curtain Specs</a></li>
              <li><a href="#before-after" className="hover:text-amber-300 transition-colors">Before & After Slider</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400 font-light space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} Chic Interiors Zimbabwe. All Rights Reserved. Luxury Curtains, Blinds & Wallpapers in Harare.
          </div>

          <div className="flex items-center space-x-6">
            <span>Curtains Zimbabwe • Luxury Curtains Harare • Blinds Zimbabwe</span>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
