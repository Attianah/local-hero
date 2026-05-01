'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeftRight, Send, CheckCircle2 } from 'lucide-react';
import { Hero, CATEGORY_CONFIG } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface BarterModalProps {
  hero: Hero | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function BarterModal({ hero, isOpen, onClose }: BarterModalProps) {
  const [selectedOfferedSkill, setSelectedOfferedSkill] = useState<string | null>(null);
  const [selectedWantedSkill, setSelectedWantedSkill] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!hero) return null;

  const handleSubmit = () => {
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setSelectedOfferedSkill(null);
      setSelectedWantedSkill(null);
      setMessage('');
      onClose();
    }, 2500);
  };

  const primaryCategory = hero.skillsOffered[0]?.category || 'technical';
  const config = CATEGORY_CONFIG[primaryCategory];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 bg-gray-300 rounded-full" />
            </div>

            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Propose a Barter
                </h2>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <X size={16} className="text-gray-500" />
                </button>
              </div>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                  >
                    <CheckCircle2 size={64} className="text-green-500" />
                  </motion.div>
                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-xl font-bold text-gray-900 mt-4"
                  >
                    Barter Request Sent!
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="text-sm text-gray-500 mt-2 text-center"
                  >
                    {hero.name.split(' ')[0]} will receive your proposal. You&apos;ll be notified when they respond.
                  </motion.p>
                </motion.div>
              ) : (
                <>
                  {/* Who you're bartering with */}
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl mb-6">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: config.color }}
                    >
                      {hero.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{hero.name}</p>
                      <p className="text-xs text-gray-500">{hero.neighborhood}</p>
                    </div>
                  </div>

                  {/* I need their skill */}
                  <div className="mb-5">
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">
                      I need their&hellip;
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {hero.skillsOffered.map((skill) => {
                        const skillConfig = CATEGORY_CONFIG[skill.category];
                        const isSelected = selectedOfferedSkill === skill.name;
                        return (
                          <motion.button
                            key={skill.name}
                            onClick={() => setSelectedOfferedSkill(skill.name)}
                            className={`
                              px-3 py-2 rounded-xl text-sm font-medium transition-all
                              ${
                                isSelected
                                  ? 'text-white shadow-md'
                                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
                              }
                            `}
                            style={
                              isSelected
                                ? { backgroundColor: skillConfig.color, boxShadow: `0 2px 8px ${skillConfig.color}40` }
                                : undefined
                            }
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                          >
                            {skill.name}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Exchange arrow */}
                  <div className="flex justify-center my-3">
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="w-10 h-10 rounded-full bg-[#4F46E5]/10 flex items-center justify-center"
                    >
                      <ArrowLeftRight size={18} className="text-[#4F46E5]" />
                    </motion.div>
                  </div>

                  {/* In exchange for my skill */}
                  <div className="mb-5">
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">
                      In exchange for my&hellip;
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {hero.skillsWanted.map((skill) => {
                        const skillConfig = CATEGORY_CONFIG[skill.category];
                        const isSelected = selectedWantedSkill === skill.name;
                        return (
                          <motion.button
                            key={skill.name}
                            onClick={() => setSelectedWantedSkill(skill.name)}
                            className={`
                              px-3 py-2 rounded-xl text-sm font-medium transition-all
                              ${
                                isSelected
                                  ? 'text-white shadow-md'
                                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
                              }
                            `}
                            style={
                              isSelected
                                ? { backgroundColor: '#E2725B', boxShadow: '0 2px 8px #E2725B40' }
                                : undefined
                            }
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                          >
                            {skill.name}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Summary */}
                  {selectedOfferedSkill && selectedWantedSkill && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-gradient-to-r from-[#4F46E5]/5 to-[#E2725B]/5 rounded-xl mb-5 border border-gray-100"
                    >
                      <p className="text-sm text-gray-700">
                        <span className="font-semibold">You:</span> &ldquo;I need your{' '}
                        <span className="font-bold text-[#4F46E5]">{selectedOfferedSkill}</span>{' '}
                        in exchange for my{' '}
                        <span className="font-bold text-[#E2725B]">{selectedWantedSkill}</span>&rdquo;
                      </p>
                    </motion.div>
                  )}

                  {/* Message */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">
                      Add a message (optional)
                    </h3>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Hey! I'd love to exchange skills with you..."
                      className="w-full p-3 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] resize-none h-24"
                    />
                  </div>

                  {/* Submit */}
                  <Button
                    onClick={handleSubmit}
                    disabled={!selectedOfferedSkill || !selectedWantedSkill}
                    className="w-full py-6 text-base font-semibold rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Send size={18} className="mr-2" />
                    Send Barter Request
                  </Button>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
