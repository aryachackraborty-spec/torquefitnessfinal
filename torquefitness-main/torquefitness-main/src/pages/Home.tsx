import React from 'react';
import { motion } from 'motion/react';
import { CTAButton } from '../components/CTAButton';
import { useBranch } from '../BranchContext';
import { BRANCHES } from '../constants';
import { CheckCircle2, Users, Trophy, Zap } from 'lucide-react';

export const Home = () => {
  const { activeBranch } = useBranch();
  const branch = BRANCHES[activeBranch];

  return (
    <div className="pt-24 md:pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] md:h-[90vh] flex items-center justify-center overflow-hidden py-20 md:py-0">
        {/* Video Placeholder Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/d/1-1_6-6-6-6-6-6-6-6-6-6-6-6-6-6-6-6"
            alt="Elite Performance Facility"
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-brand-black" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-red font-black tracking-[0.3em] uppercase text-[10px] sm:text-sm mb-4 block">
              ESTABLISHED IN KOLKATA
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black italic tracking-tighter leading-[0.95] sm:leading-none mb-6 md:mb-8">
              KOLKATA’S #1 <br />
              <span className="text-brand-red">ELITE PERFORMANCE</span> GYM
            </h1>
            <p className="text-zinc-400 text-base md:text-xl mb-10 md:mb-12 max-w-2xl mx-auto font-medium">
              Stop exercising. Start training. Join the elite community at {branch.name} and transform your life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton text="CLAIM 1-DAY FREE PASS" className="text-base px-8 sm:text-lg sm:px-12" source="Hero Main" />
              <a href="#process" className="border-2 border-white text-white font-bold py-3 px-8 sm:py-4 sm:px-12 text-sm sm:text-base uppercase tracking-widest hover:bg-white hover:text-brand-black transition-all">
                LEARN MORE
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-zinc-950 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {[
            { label: 'TRANSFORMATIONS', value: '500+', icon: Trophy },
            { label: 'ELITE COACHES', value: '15+', icon: Users },
            { label: 'SQ FT FACILITY', value: '10K+', icon: Zap },
            { label: 'WARRIORS', value: '1200+', icon: CheckCircle2 },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <stat.icon className="mx-auto text-brand-red mb-4" size={32} />
              <div className="text-4xl md:text-5xl font-black italic text-white mb-2">{stat.value}</div>
              <div className="text-zinc-500 text-xs font-bold tracking-widest uppercase">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Break */}
      <div className="py-12 flex justify-center">
        <CTAButton source="After Stats CTA" />
      </div>

      {/* About Us Section */}
      <section className="py-32 bg-brand-black">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter mb-8 leading-none">
              THE <span className="text-brand-red">TORQUE</span> <br /> STANDARD
            </h2>
            <p className="text-zinc-400 text-lg mb-6 leading-relaxed">
              Torque Fitness is Kolkata's premier elite performance facility. We don't just build bodies; we build warriors. Our scientifically backed training methodologies and high-intensity environment are designed for those who demand more from their training.
            </p>
            <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
              Whether you're a professional athlete or just starting your journey, we provide the tools, the coaching, and the community to help you unlock your true potential.
            </p>
            <div className="flex justify-center">
              <CTAButton text="JOIN THE TRIBE" source="Home About Us" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-32 bg-zinc-950 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter mb-4">WHY <span className="text-brand-red">TORQUE?</span></h2>
            <p className="text-zinc-500 uppercase tracking-widest text-sm">What sets us apart from the rest</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'ELITE EQUIPMENT',
                desc: 'Hammer Strength, Rogue, and custom-built machines for maximum muscle recruitment.',
                icon: Zap
              },
              {
                title: 'EXPERT COACHING',
                desc: 'Certified strength coaches who walk the walk and lead by example.',
                icon: Users
              },
              {
                title: 'COMMUNITY',
                desc: 'A tribe of like-minded athletes pushing each other to the limit every single day.',
                icon: Trophy
              },
              {
                title: 'RESULTS FOCUSED',
                desc: 'No fluff. No ego. Just hard work and measurable progress.',
                icon: CheckCircle2
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-brand-black border border-zinc-900 hover:border-brand-red transition-all group"
              >
                <item.icon className="text-brand-red mb-6 group-hover:scale-110 transition-transform" size={40} />
                <h3 className="text-xl font-black italic mb-4 uppercase">{item.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Process */}
      <section id="process" className="py-32 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter mb-4">HOW TO <span className="text-brand-red">START</span></h2>
            <p className="text-zinc-500 uppercase tracking-widest text-sm">Three steps to your elite transformation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'BOOK CONSULT', desc: 'Meet with an elite coach to discuss your goals and assess your current level.' },
              { step: '02', title: 'CUSTOM PLAN', desc: 'Get a personalized training and nutrition roadmap designed for your body.' },
              { step: '03', title: 'EXECUTE', desc: 'Train with intensity in our high-performance environment and see results.' },
            ].map((item, i) => (
              <div key={i} className="relative p-12 bg-zinc-950 border border-zinc-900 group hover:border-brand-red transition-all">
                <div className="text-6xl font-black text-zinc-900 group-hover:text-brand-red/20 transition-colors absolute top-4 right-8">
                  {item.step}
                </div>
                <h3 className="text-2xl font-black italic mb-4 relative z-10">{item.title}</h3>
                <p className="text-zinc-400 leading-relaxed relative z-10">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Break */}
      <div className="py-12 flex justify-center">
        <CTAButton source="After Process CTA" />
      </div>


      <section className="py-32 bg-zinc-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-red/5 skew-x-12 translate-x-1/4" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter mb-6 leading-none">
                DOWNLOAD OUR <br />
                <span className="text-brand-red">7-DAY SHRED</span> GUIDE
              </h2>
              <p className="text-zinc-400 text-lg mb-8">
                Kickstart your journey with our expert-designed training and nutrition guide. Completely free for a limited time.
              </p>
              <ul className="space-y-4 mb-10">
                {['Daily Workout Plan', 'Nutrition Cheat Sheet', 'Recovery Protocols', 'Supplement Guide'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white font-bold uppercase tracking-wider text-sm">
                    <CheckCircle2 className="text-brand-red" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-brand-black border border-brand-red p-10 red-border-glow">
              <h3 className="text-2xl font-black italic mb-8">GET THE GUIDE NOW</h3>
              <form className="space-y-4">
                <input type="text" placeholder="FULL NAME" className="input-field w-full" required />
                <input type="email" placeholder="EMAIL ADDRESS" className="input-field w-full" required />
                <button type="submit" className="btn-primary w-full mt-4">
                  SEND ME THE GUIDE
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Break */}
      <div className="py-12 flex justify-center">
        <CTAButton source="Final Home CTA" />
      </div>
    </div>
  );
};
