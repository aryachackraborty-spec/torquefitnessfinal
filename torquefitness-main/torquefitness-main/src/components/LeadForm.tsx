import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { useBranch } from '../BranchContext';
import { BRANCHES } from '../constants';

interface LeadFormProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  source?: string;
}

export const LeadForm = ({ isOpen, onClose, title = "CLAIM YOUR 1-DAY FREE PASS", source = "General" }: LeadFormProps) => {
  const { activeBranch } = useBranch();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const goal = formData.get('goal') as string;

    // Construct WhatsApp message
    const message = `New Lead from Torque Fitness!\n\nName: ${name}\nPhone: ${phone}\nGoal: ${goal}\nBranch: ${BRANCHES[activeBranch].name}\nSource: ${source}`;
    const whatsappUrl = `https://wa.me/918777529814?text=${encodeURIComponent(message)}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');

    // Show success state
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-zinc-950 border border-brand-red p-8 red-border-glow"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            {isSubmitted ? (
              <div className="text-center py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <h3 className="text-2xl font-bold mb-2">WARRIOR REGISTERED!</h3>
                <p className="text-zinc-400">Our team from {BRANCHES[activeBranch].name} will call you shortly.</p>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-black mb-2 italic tracking-tighter text-brand-red">{title}</h2>
                <p className="text-zinc-400 mb-8 text-sm uppercase tracking-widest">Join the elite at {BRANCHES[activeBranch].name}</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input name="name" type="text" placeholder="FULL NAME" required className="input-field w-full" />
                  <input name="phone" type="tel" placeholder="PHONE NUMBER" required className="input-field w-full" />
                  <select name="goal" required className="input-field w-full" defaultValue="">
                    <option value="" disabled>FITNESS GOAL</option>
                    <option value="weight-loss">Weight Loss</option>
                    <option value="muscle-gain">Muscle Gain</option>
                    <option value="strength">Strength & Power</option>
                    <option value="crossfit">CrossFit Performance</option>
                  </select>
                  <button type="submit" className="btn-primary w-full mt-4">
                    GET ACCESS NOW
                  </button>
                  <p className="text-[10px] text-zinc-600 text-center uppercase mt-4">
                    By clicking, you agree to be contacted by Torque Fitness.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
