import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { X, Calendar, Send, PhoneCall, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/mockData';

interface BookConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookConsultationModal: React.FC<BookConsultationModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    projectType: 'Residential',
    location: 'Harare',
    budget: '$500 - $1,500',
    preferredDate: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent, actionType: 'quote' | 'book') => {
    e.preventDefault();
    setSubmitted(true);

    // Trigger luxury confetti celebration
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      // ignore
    }

    // Prepare WhatsApp deep link
    const waText = `Hello Chic Interiors! I would like to request a ${actionType === 'quote' ? 'Quick Quote' : 'Site Consultation'}.\n\n` +
      `*Name:* ${formData.fullName}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Email:* ${formData.email}\n` +
      `*Project Type:* ${formData.projectType}\n` +
      `*Location:* ${formData.location}\n` +
      `*Estimated Budget:* ${formData.budget}\n` +
      `*Preferred Date:* ${formData.preferredDate || 'Flexible'}\n` +
      `*Notes:* ${formData.message || 'None'}`;

    setTimeout(() => {
      window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(waText)}`, '_blank');
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white dark:bg-[#0F2027] text-[#0F2027] dark:text-white rounded-3xl overflow-hidden max-w-2xl w-full shadow-2xl border border-gray-200 dark:border-white/10 relative text-left"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-10 p-2.5 rounded-full bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-6 sm:p-10 max-h-[90vh] overflow-y-auto">
            
            {!submitted ? (
              <div>
                <div className="mb-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2C5364] dark:text-teal-400 block mb-1">
                    Bespoke Fitting
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                    Book Site Consultation
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 font-light mt-1">
                    Complete the form below for laser measurement, fabric swatch inspection, and expert interior advice at your premises.
                  </p>
                </div>

                <form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider block mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Michelle Musonza"
                        className="w-full bg-[#FAF9F6] dark:bg-[#152932] border border-gray-300 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2C5364]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider block mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+263 77 ..."
                        className="w-full bg-[#FAF9F6] dark:bg-[#152932] border border-gray-300 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2C5364]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider block mb-1">Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="client@domain.co.zw"
                        className="w-full bg-[#FAF9F6] dark:bg-[#152932] border border-gray-300 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2C5364]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider block mb-1">Project Type</label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full bg-[#FAF9F6] dark:bg-[#152932] border border-gray-300 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2C5364]"
                      >
                        <option value="Residential">Residential Villa / House</option>
                        <option value="Commercial">Commercial / Executive Office</option>
                        <option value="Hospitality">Hotel / Restaurant / Embassy</option>
                        <option value="Apartment">Luxury Apartment</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider block mb-1">Location / Suburb</label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="e.g. Borrowdale, Harare"
                        className="w-full bg-[#FAF9F6] dark:bg-[#152932] border border-gray-300 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2C5364]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider block mb-1">Estimated Budget</label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full bg-[#FAF9F6] dark:bg-[#152932] border border-gray-300 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2C5364]"
                      >
                        <option value="Under $500">Under $500</option>
                        <option value="$500 - $1,500">$500 - $1,500</option>
                        <option value="$1,500 - $3,500">$1,500 - $3,500</option>
                        <option value="$3,500+">$3,500+ (Full Estate Solution)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider block mb-1">Preferred Date</label>
                      <input
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full bg-[#FAF9F6] dark:bg-[#152932] border border-gray-300 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2C5364]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider block mb-1">Project Details / Notes</label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about window dimensions, desired fabrics, wave tracks, or wallpapers..."
                      className="w-full bg-[#FAF9F6] dark:bg-[#152932] border border-gray-300 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2C5364]"
                    />
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="button"
                      onClick={(e) => handleSubmit(e, 'book')}
                      className="w-full sm:w-1/2 py-3.5 text-xs font-semibold tracking-wider text-white uppercase bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
                    >
                      <Calendar className="w-4 h-4 text-amber-300" />
                      <span>Book Consultation</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => handleSubmit(e, 'quote')}
                      className="w-full sm:w-1/2 py-3.5 text-xs font-semibold tracking-wider text-emerald-950 uppercase bg-emerald-400 hover:bg-emerald-300 rounded-full shadow-md transition-all flex items-center justify-center space-x-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Request Instant Quote</span>
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-2xl font-bold">
                  Consultation Request Dispatched!
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-300 font-light max-w-md mx-auto">
                  Thank you, <strong className="font-semibold">{formData.fullName}</strong>. Opening WhatsApp to connect directly with our master interior stylist at <span className="font-mono">{BUSINESS_INFO.phone}</span>.
                </p>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider bg-gray-100 dark:bg-white/10 rounded-full"
                >
                  Close Modal
                </button>
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
