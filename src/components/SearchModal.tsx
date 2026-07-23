import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { FEATURED_COLLECTIONS, SERVICES_LIST } from '../data/mockData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBookModal: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onOpenBookModal }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredCollections = FEATURED_COLLECTIONS.filter(c =>
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.description.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredServices = SERVICES_LIST.filter(s =>
    s.title.toLowerCase().includes(query.toLowerCase()) ||
    s.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="bg-white dark:bg-[#0F2027] text-[#0F2027] dark:text-white rounded-2xl overflow-hidden max-w-lg w-full shadow-2xl border border-gray-200 dark:border-white/10 relative text-left"
        >
          {/* Header Input Bar */}
          <div className="p-4 border-b border-gray-100 dark:border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-3 w-full pr-3">
              <Search className="w-4 h-4 text-gray-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search curtains, tracks, wallpapers..."
                className="w-full bg-transparent text-sm text-[#0F2027] dark:text-white focus:outline-none placeholder:text-gray-400"
              />
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-400 hover:text-black dark:hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Search Content */}
          <div className="p-5 max-h-[55vh] overflow-y-auto space-y-4">
            {query.trim().length === 0 ? (
              <div className="py-2">
                <span className="text-xs text-gray-400 block mb-2 font-medium">Quick suggestions:</span>
                <div className="flex flex-wrap gap-2">
                  {['Wave Curtains', 'Motorised Tracks', 'Wallpaper', 'Blockout Blinds'].map(tag => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag.toLowerCase())}
                      className="px-3 py-1 rounded-full bg-gray-100 dark:bg-white/10 text-xs text-gray-600 dark:text-gray-300 hover:bg-teal-50 dark:hover:bg-teal-900/30 hover:text-teal-600 dark:hover:text-teal-300 transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {/* Collections */}
                {filteredCollections.length > 0 && (
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-2">
                      Collections
                    </h4>
                    <div className="space-y-1.5">
                      {filteredCollections.slice(0, 3).map(c => (
                        <a
                          key={c.id}
                          href="#collections"
                          onClick={onClose}
                          className="p-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors flex items-center justify-between group"
                        >
                          <div>
                            <span className="text-xs font-medium text-[#0F2027] dark:text-white block">{c.title}</span>
                            <span className="text-[10px] text-gray-400">{c.category}</span>
                          </div>
                          <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-teal-500 transition-colors" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Services */}
                {filteredServices.length > 0 && (
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-2">
                      Services
                    </h4>
                    <div className="space-y-1.5">
                      {filteredServices.slice(0, 3).map(s => (
                        <a
                          key={s.id}
                          href="#services"
                          onClick={onClose}
                          className="p-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors flex items-center justify-between group"
                        >
                          <div>
                            <span className="text-xs font-medium text-[#0F2027] dark:text-white block">{s.title}</span>
                          </div>
                          <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-teal-500 transition-colors" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Empty State */}
                {filteredCollections.length === 0 && filteredServices.length === 0 && (
                  <div className="text-center py-6">
                    <p className="text-xs text-gray-400 mb-3">No results for "{query}"</p>
                    <button
                      onClick={() => {
                        onClose();
                        onOpenBookModal();
                      }}
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#0F2027] dark:bg-white dark:text-[#0F2027] rounded-full"
                    >
                      Book Consultation
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

