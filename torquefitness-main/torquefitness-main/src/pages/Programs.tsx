import React from 'react';
import { motion } from 'motion/react';
import { PROGRAMS } from '../constants';
import { CTAButton } from '../components/CTAButton';
import { CheckCircle2 } from 'lucide-react';

export const Programs = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter mb-4">OUR <span className="text-brand-red">PROGRAMS</span></h1>
          <p className="text-zinc-500 uppercase tracking-widest text-sm max-w-2xl mx-auto">
            Scientifically backed training methodologies designed for maximum performance and aesthetic results.
          </p>
        </div>

        <div className="space-y-32">
          {PROGRAMS.map((program, i) => (
            <motion.div 
              key={program.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.01 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center p-8 bg-zinc-950/50 border border-transparent hover:border-brand-red/20 hover:shadow-[0_0_50px_rgba(255,0,0,0.05)] transition-all duration-500`}
            >
              <div className="flex-1 relative group">
                <div className="absolute -inset-4 border border-brand-red/30 group-hover:border-brand-red transition-all duration-500" />
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full aspect-video object-cover relative z-10"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-4xl font-black italic mb-6 text-brand-red">{program.title}</h2>
                <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                  {program.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {['Expert Coaching', 'Personalized Scaling', 'Performance Tracking', 'Community Support'].map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                      <CheckCircle2 className="text-brand-red" size={18} />
                      {feat}
                    </div>
                  ))}
                </div>
                <CTAButton text="CHECK AVAILABILITY" source={`Program: ${program.title}`} className="w-full sm:w-auto" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features & Benefits Section */}
        <section className="py-32 border-t border-zinc-900 mt-32">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter mb-4">THE <span className="text-brand-red">TORQUE</span> ADVANTAGE</h2>
            <p className="text-zinc-500 uppercase tracking-widest text-sm">Why elite athletes choose us</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: 'ELITE EQUIPMENT', 
                benefit: 'Access to Hammer Strength and Rogue equipment for maximum muscle recruitment and safety.',
                feature: 'Professional-grade machines'
              },
              { 
                title: 'EXPERT COACHING', 
                benefit: 'Personalized guidance from certified strength coaches who walk the walk.',
                feature: 'Certified Professionals'
              },
              { 
                title: 'PERFORMANCE TRACKING', 
                benefit: 'Measure your progress with data-driven assessments and performance logs.',
                feature: 'Data-Driven Results'
              },
              { 
                title: 'COMMUNITY SUPPORT', 
                benefit: 'Train alongside a tribe of like-minded warriors pushing you to your limits.',
                feature: 'Unrivaled Atmosphere'
              },
              { 
                title: 'NUTRITION GUIDANCE', 
                benefit: 'Fuel your performance with expert-designed nutrition protocols and supplement advice.',
                feature: 'Holistic Approach'
              },
              { 
                title: 'RECOVERY PROTOCOLS', 
                benefit: 'Optimize your results with specialized recovery advice and mobility training.',
                feature: 'Longevity Focused'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-zinc-950 border border-zinc-900 hover:border-brand-red transition-all group"
              >
                <div className="text-brand-red text-xs font-black tracking-[0.3em] uppercase mb-4 opacity-50 group-hover:opacity-100 transition-opacity">
                  {item.feature}
                </div>
                <h3 className="text-2xl font-black italic mb-4 uppercase tracking-tighter">{item.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.benefit}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Break */}
        <div className="py-32 flex justify-center">
          <CTAButton source="Programs Page Bottom CTA" />
        </div>
      </div>
    </div>
  );
};
