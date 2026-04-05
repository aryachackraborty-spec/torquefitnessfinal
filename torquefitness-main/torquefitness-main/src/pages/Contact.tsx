import React from 'react';
import { motion } from 'motion/react';
import { useBranch } from '../BranchContext';
import { BRANCHES } from '../constants';
import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';

export const Contact = () => {
  const { activeBranch } = useBranch();
  const branch = BRANCHES[activeBranch];
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const selectedBranch = formData.get('branch') as string;
    const goal = formData.get('goal') as string;
    const journey = formData.get('journey') as string;

    // Construct WhatsApp message
    const message = `New Registration from Torque Fitness Website!\n\nName: ${firstName} ${lastName}\nPhone: ${phone}\nEmail: ${email}\nGoal: ${goal}\nBranch: ${selectedBranch}\nJourney: ${journey || 'N/A'}`;
    const whatsappUrl = `https://wa.me/918777529814?text=${encodeURIComponent(message)}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');

    // Show success state
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter mb-4">JOIN THE <span className="text-brand-red">ELITE</span></h1>
          <p className="text-zinc-500 uppercase tracking-widest text-sm">Start your transformation today</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-zinc-950 border border-brand-red p-10 red-border-glow"
          >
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
                <h3 className="text-2xl font-bold mb-2">APPLICATION SENT!</h3>
                <p className="text-zinc-400">Our team will contact you shortly to finalize your registration.</p>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-black italic mb-8 text-brand-red">REGISTRATION FORM</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input name="firstName" type="text" placeholder="FIRST NAME" className="input-field w-full" required />
                    <input name="lastName" type="text" placeholder="LAST NAME" className="input-field w-full" required />
                  </div>
                  <input name="email" type="email" placeholder="EMAIL ADDRESS" className="input-field w-full" required />
                  <input name="phone" type="tel" placeholder="PHONE NUMBER" className="input-field w-full" required />

                  <select name="branch" className="input-field w-full" required defaultValue="">
                    <option value="" disabled>SELECT YOUR BRANCH</option>
                    <option value="TORQUE FITNESS (BAGHAJATIN)">TORQUE FITNESS (BAGHAJATIN)</option>
                    <option value="Torque Fitness 2.0(Jadavpur)">Torque Fitness 2.0(Jadavpur)</option>
                  </select>

                  <select name="goal" className="input-field w-full" required defaultValue="">
                    <option value="" disabled>YOUR FITNESS GOAL</option>
                    <option value="Weight Loss">Weight Loss</option>
                    <option value="Muscle Gain">Muscle Gain</option>
                    <option value="Strength & Power">Strength & Power</option>
                    <option value="CrossFit Performance">CrossFit Performance</option>
                    <option value="General Fitness">General Fitness</option>
                  </select>

                  <textarea
                    name="journey"
                    placeholder="TELL US ABOUT YOUR FITNESS JOURNEY (OPTIONAL)"
                    rows={4}
                    className="input-field w-full resize-none"
                  ></textarea>

                  <button type="submit" className="btn-primary w-full text-lg">
                    SUBMIT APPLICATION
                  </button>
                  <p className="text-[10px] text-zinc-600 text-center uppercase">
                    Our team will contact you within 24 hours to schedule your consultation.
                  </p>
                </form>
              </>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="space-y-12">
              <div>
                <h3 className="text-2xl font-black italic mb-6 flex items-center gap-3">
                  <MessageSquare className="text-brand-red" />
                  GET IN TOUCH
                </h3>
                <div className="space-y-6">
                  <div className="space-y-4">
                    <a href={`tel:${branch.phone}`} className="flex items-center gap-4 group">
                      <div className="w-12 h-12 bg-zinc-900 flex items-center justify-center group-hover:bg-brand-red transition-colors shrink-0">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="text-zinc-500 text-xs font-bold tracking-widest uppercase">Call Us (Main)</p>
                        <p className="text-white font-bold text-lg">{branch.phone}</p>
                      </div>
                    </a>
                    {branch.secondaryPhone && (
                      <a href={`tel:${branch.secondaryPhone}`} className="flex items-center gap-4 group">
                        <div className="w-12 h-12 bg-zinc-900 flex items-center justify-center group-hover:bg-brand-red transition-colors shrink-0">
                          <Phone size={20} />
                        </div>
                        <div>
                          <p className="text-zinc-500 text-xs font-bold tracking-widest uppercase">Call Us (Secondary)</p>
                          <p className="text-white font-bold text-lg">{branch.secondaryPhone}</p>
                        </div>
                      </a>
                    )}
                  </div>
                  <a href="mailto:info@torquefitness.in" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-zinc-900 flex items-center justify-center group-hover:bg-brand-red transition-colors">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-zinc-500 text-xs font-bold tracking-widest uppercase">Email Us</p>
                      <p className="text-white font-bold text-lg">info@torquefitness.in</p>
                    </div>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-black italic mb-6 flex items-center gap-3">
                  <MapPin className="text-brand-red" />
                  VISIT US
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {Object.values(BRANCHES).map((b) => (
                    <div key={b.name} className="p-6 bg-zinc-950 border border-zinc-900">
                      <h4 className="text-brand-red font-black text-sm mb-2 uppercase">{b.name}</h4>
                      <p className="text-zinc-500 text-xs leading-relaxed">{b.address}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 bg-brand-red/10 border border-brand-red/20">
                <h4 className="text-white font-black italic mb-2">READY TO COMMIT?</h4>
                <p className="text-zinc-400 text-sm mb-0">
                  Walk-ins are welcome during training hours. Bring your intensity, we'll provide the rest.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
