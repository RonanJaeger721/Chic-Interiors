import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, HelpCircle, ArrowRight, RotateCcw, Calendar } from 'lucide-react';

interface QuizProps {
  onOpenBookModal: () => void;
}

export const CurtainQuiz: React.FC<QuizProps> = ({ onOpenBookModal }) => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    lightNeed: '',
    roomType: '',
    operationStyle: ''
  });

  const questions = [
    {
      step: 1,
      title: 'What is your primary light control priority?',
      options: [
        { label: 'Total Dark Night Sleep (Blockout)', value: 'blockout' },
        { label: 'Soft Daylight Diffused Glow (Sheer)', value: 'sheer' },
        { label: 'Daytime Glow + Night Blockout (Dual Layer)', value: 'dual' },
        { label: 'Precision Adjustable Slats (Blinds)', value: 'blinds' }
      ]
    },
    {
      step: 2,
      title: 'Which space are you styling?',
      options: [
        { label: 'Living Room / Double-Volume Lounge', value: 'living' },
        { label: 'Master Bedroom / Guest Suite', value: 'bedroom' },
        { label: 'Executive Boardroom / Office', value: 'office' },
        { label: 'Kitchen / Bathroom / High-Moisture', value: 'utility' }
      ]
    },
    {
      step: 3,
      title: 'How do you prefer to open and close your window treatments?',
      options: [
        { label: 'Smart Motorised Automation (Remote / App)', value: 'motorized' },
        { label: 'Smooth Architectural S-Fold Wave Track (Manual)', value: 'wave' },
        { label: 'Classic Pull Chain / Wand Control', value: 'chain' },
        { label: 'Custom Decorative Rod & Brass Rings', value: 'rod' }
      ]
    }
  ];

  const handleSelectOption = (value: string) => {
    if (step === 1) setAnswers({ ...answers, lightNeed: value });
    if (step === 2) setAnswers({ ...answers, roomType: value });
    if (step === 3) setAnswers({ ...answers, operationStyle: value });

    if (step < 3) {
      setStep(step + 1);
    } else {
      setStep(4); // Show recommendation
    }
  };

  const getRecommendation = () => {
    if (answers.operationStyle === 'motorized' || answers.lightNeed === 'dual') {
      return {
        title: 'Somfy Motorised Double Wave Track System',
        desc: 'The ultimate luxury setup pairing Hertex linen voiles on the front wave track with a 90% thermal blockout curtain on the rear track, controlled quietly via smart remote.',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80'
      };
    }
    if (answers.lightNeed === 'sheer') {
      return {
        title: 'Belgian Linen S-Fold Wave Sheers',
        desc: 'Ethereal light-filtering slub linen drapes that diffuse Zimbabwe’s bright natural sunshine into a warm, gentle ambient glow.',
        image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80'
      };
    }
    if (answers.lightNeed === 'blinds' || answers.roomType === 'utility' || answers.roomType === 'office') {
      return {
        title: 'Architectural Sunscreen Roller or Venetian Blinds',
        desc: 'Clean, moisture-resistant 3% sunscreen roller blinds or 50mm basswood Venetian slats for crisp line architectural spaces.',
        image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1000&q=80'
      };
    }
    return {
      title: '70%-90% Lined Blockout Velvet Curtains',
      desc: 'Triple-weave heavy velvet drapes with acoustic dampening and thermal shielding, guaranteeing total night privacy and luxury.',
      image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1000&q=80'
    };
  };

  const currentQ = questions.find(q => q.step === step);
  const rec = step === 4 ? getRecommendation() : null;

  return (
    <section id="curtain-quiz" className="py-24 bg-[#F3F1EC] dark:bg-[#152932] transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2C5364] dark:text-teal-400 mb-2">
            <HelpCircle className="w-4 h-4" />
            <span>Interactive Guide</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2027] dark:text-white mb-2">
            Find Your Perfect Window Treatment
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-light">
            Answer 3 quick questions to receive a tailored recommendation for your space.
          </p>
        </div>

        {/* Quiz Card */}
        <div className="bg-white dark:bg-[#0F2027] rounded-3xl p-6 sm:p-10 shadow-2xl border border-gray-100 dark:border-white/10 text-left">
          
          {step <= 3 && currentQ && (
            <div>
              {/* Progress Bar */}
              <div className="flex items-center justify-between text-xs text-gray-400 mb-6">
                <span>Question {step} of 3</span>
                <div className="w-32 bg-gray-200 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#203A43] dark:bg-teal-400 h-full transition-all duration-300"
                    style={{ width: `${(step / 3) * 100}%` }}
                  />
                </div>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F2027] dark:text-white mb-6">
                {currentQ.title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentQ.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(opt.value)}
                    className="p-5 rounded-2xl bg-[#FAF9F6] dark:bg-[#152932] border border-gray-200 dark:border-white/10 text-left text-sm font-medium text-[#0F2027] dark:text-gray-200 hover:border-[#203A43] dark:hover:border-teal-400 hover:shadow-md transition-all flex items-center justify-between group"
                  >
                    <span>{opt.label}</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#203A43] dark:group-hover:text-teal-400 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && rec && (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="flex items-center space-x-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Your Perfect Match</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-5 h-56 rounded-2xl overflow-hidden shadow-md">
                    <img src={rec.image} alt={rec.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>

                  <div className="sm:col-span-7 space-y-3">
                    <h3 className="font-serif text-2xl font-bold text-[#0F2027] dark:text-white">
                      {rec.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-light leading-relaxed">
                      {rec.desc}
                    </p>

                    <div className="pt-2 flex flex-wrap gap-3">
                      <button
                        onClick={onOpenBookModal}
                        className="px-6 py-3 text-xs font-semibold uppercase text-white bg-gradient-to-r from-[#0F2027] to-[#2C5364] rounded-full shadow-lg hover:scale-105 transition-all flex items-center space-x-2"
                      >
                        <Calendar className="w-4 h-4 text-amber-300" />
                        <span>Book Site Consultation For This Style</span>
                      </button>

                      <button
                        onClick={() => setStep(1)}
                        className="px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white flex items-center"
                      >
                        <RotateCcw className="w-3.5 h-3.5 mr-1" />
                        <span>Retake Quiz</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}

        </div>

      </div>
    </section>
  );
};
