import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Search,
  Calendar,
  Sun,
  Moon,
  PhoneCall,
  Sparkles
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/mockData';

interface NavbarProps {
  onOpenBookModal: () => void;
  onOpenSearchModal: () => void;
  darkMode: boolean;
  setDarkMode?: (val: boolean) => void;
  onToggleDarkMode?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBookModal,
  onOpenSearchModal,
  darkMode,
  setDarkMode,
  onToggleDarkMode
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleToggleDarkMode = () => {
    if (onToggleDarkMode) {
      onToggleDarkMode();
    } else if (setDarkMode) {
      setDarkMode(!darkMode);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Collections', href: '#collections' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Motorised', href: '#motorised' },
    { name: 'Before & After', href: '#before-after' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'AI Studio', href: '#ai-inspiration' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-nav py-3.5 shadow-sm'
          : 'bg-gradient-to-b from-black/60 via-black/30 to-transparent text-white py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#hero"
            className="flex items-center space-x-3 group text-left"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-serif text-lg font-bold transition-all duration-300 ${
              scrolled
                ? 'bg-[#0F2027] text-white dark:bg-white dark:text-[#0F2027]'
                : 'bg-white/10 backdrop-blur-md text-white border border-white/20'
            }`}>
              CI
            </div>
            <div>
              <span className={`font-serif text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-300 block ${
                scrolled
                  ? 'text-[#0F2027] dark:text-white'
                  : 'text-white'
              }`}>
                Chic Interiors
              </span>
              <span className={`text-[10px] tracking-[0.25em] uppercase font-light block -mt-1 ${
                scrolled
                  ? 'text-gray-500 dark:text-gray-400'
                  : 'text-white/80'
              }`}>
                Zimbabwe • Luxury
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`transition-colors duration-200 relative py-1 hover:opacity-100 ${
                  scrolled
                    ? 'text-gray-700 hover:text-[#2C5364] dark:text-gray-200 dark:hover:text-white'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.name}
                {link.name === 'AI Studio' && (
                  <span className="inline-flex items-center px-1.5 py-0.5 ml-1 text-[9px] font-semibold tracking-wider text-amber-900 bg-amber-200 rounded-full">
                    <Sparkles className="w-2.5 h-2.5 mr-0.5" />
                    NEW
                  </span>
                )}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearchModal}
              title="Search collections & services"
              className={`p-2.5 rounded-full transition-all duration-300 ${
                scrolled
                  ? 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/10'
                  : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={handleToggleDarkMode}
              title="Toggle theme"
              className={`p-2.5 rounded-full transition-all duration-300 ${
                scrolled
                  ? 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/10'
                  : 'text-white/90 hover:bg-white/10'
              }`}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-300" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* Direct WhatsApp Call Link */}
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden md:flex items-center space-x-2 text-xs px-3.5 py-2 rounded-full border transition-all ${
                scrolled
                  ? 'border-gray-300 text-gray-700 hover:border-[#203A43] dark:border-gray-700 dark:text-gray-300'
                  : 'border-white/30 text-white hover:bg-white/10'
              }`}
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-500" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>

            {/* Book Consultation Button */}
            <button
              onClick={onOpenBookModal}
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] rounded-full shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 border border-white/10"
            >
              <Calendar className="w-3.5 h-3.5 mr-2" />
              Book Consultation
            </button>
          </div>

          {/* Mobile Menu & Quick Actions Toggle */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={handleToggleDarkMode}
              className={`p-2 rounded-full ${
                scrolled ? 'text-gray-800 dark:text-white' : 'text-white'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={onOpenSearchModal}
              className={`p-2 rounded-full ${
                scrolled ? 'text-gray-800 dark:text-white' : 'text-white'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2.5 rounded-lg transition-colors ${
                scrolled
                  ? 'text-gray-800 hover:bg-gray-100 dark:text-white dark:hover:bg-white/10'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-[#0F2027]/98 backdrop-blur-2xl text-white border-b border-white/10 shadow-2xl py-6 px-6 transition-all animate-fadeIn">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-serif tracking-wide py-2 border-b border-white/10 flex items-center justify-between hover:text-teal-300"
              >
                <span>{link.name}</span>
                {link.name === 'AI Studio' && (
                  <span className="text-xs bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full font-sans font-bold">
                    AI Inspiration
                  </span>
                )}
              </a>
            ))}

            <div className="pt-4 flex flex-col space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBookModal();
                }}
                className="w-full py-3 text-center text-sm font-semibold tracking-wider uppercase text-white bg-gradient-to-r from-[#203A43] to-[#2C5364] rounded-full shadow-lg"
              >
                Book Consultation
              </button>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hello%20Chic%20Interiors%2C%20I%20would%20like%20to%20inquire%20about%20your%20luxury%20curtains%20and%20interior%20solutions.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 text-center text-sm font-medium text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 rounded-full flex items-center justify-center space-x-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>WhatsApp +263 77 382 4395</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
