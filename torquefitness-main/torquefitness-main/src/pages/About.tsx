import React from 'react';
import { motion } from 'motion/react';
import { TRAINERS } from '../constants';
import { CTAButton } from '../components/CTAButton';
import { Shield, Target, Zap } from 'lucide-react';

export const About = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Philosophy */}
        <section className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter mb-8 leading-none">
                THE <span className="text-brand-red">WARRIOR</span> <br /> PHILOSOPHY
              </h1>
              <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                At Torque Fitness, we believe that fitness is more than just physical appearance. It's about mental fortitude, discipline, and the relentless pursuit of excellence. 
              </p>
              <p className="text-zinc-400 text-lg mb-12 leading-relaxed">
                Our facility is designed for those who are tired of the "big box" gym experience. We provide the tools, the coaching, and the environment for real transformation.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {[
                  { icon: Shield, title: 'DISCIPLINE' },
                  { icon: Target, title: 'PRECISION' },
                  { icon: Zap, title: 'INTENSITY' },
                ].map((item, i) => (
                  <div key={i} className="text-center">
                    <item.icon className="mx-auto text-brand-red mb-3" size={32} />
                    <h3 className="text-xs font-black tracking-widest uppercase">{item.title}</h3>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 border-t-4 border-l-4 border-brand-red" />
              <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80" 
                alt="Gym Philosophy" 
                className="w-full grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 border-b-4 border-r-4 border-brand-red" />
            </div>
          </div>
        </section>

        {/* CTA Break */}
        <div className="py-12 flex justify-center">
          <CTAButton text="TRAIN WITH THE BEST" source="About Philosophy CTA" />
        </div>

        {/* Our Story */}
        <section className="py-24 border-t border-zinc-900">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80" 
                alt="Torque Fitness Story" 
                className="w-full grayscale border border-zinc-800"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter mb-6">OUR <span className="text-brand-red">STORY</span></h2>
              <p className="text-zinc-400 text-lg mb-6 leading-relaxed">
                Founded with a vision to redefine the fitness landscape in Kolkata, Torque Fitness started as a small community of dedicated athletes. Today, we are recognized as the <span className="text-white font-bold">Best Gym in Baghajatin</span> and a <span className="text-white font-bold">Top Fitness Center in Jadavpur</span>.
              </p>
              <p className="text-zinc-400 text-lg leading-relaxed">
                Our journey has been fueled by a passion for <span className="text-brand-red font-bold">Elite Performance</span>. We've moved beyond the traditional gym model to create a sanctuary for those who demand more from their training. From <span className="text-white font-bold">CrossFit Kolkata</span> enthusiasts to professional powerlifters, our story is written by the sweat and success of our members.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24 border-t border-zinc-900">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-12 bg-zinc-950 border border-zinc-900 hover:border-brand-red transition-colors"
            >
              <Target className="text-brand-red mb-6" size={48} />
              <h3 className="text-3xl font-black italic mb-6 uppercase">OUR <span className="text-brand-red">MISSION</span></h3>
              <p className="text-zinc-400 leading-relaxed">
                To provide world-class strength and conditioning facilities that empower the people of Kolkata to achieve peak physical performance. We are committed to delivering expert coaching and a results-driven environment that fosters discipline and resilience.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-12 bg-zinc-950 border border-zinc-900 hover:border-brand-red transition-colors"
            >
              <Zap className="text-brand-red mb-6" size={48} />
              <h3 className="text-3xl font-black italic mb-6 uppercase">OUR <span className="text-brand-red">VISION</span></h3>
              <p className="text-zinc-400 leading-relaxed">
                To become the ultimate hub for athletic excellence in Eastern India. We envision a community where every individual, regardless of their starting point, has access to the tools and knowledge required to unlock their true potential and lead a life of strength.
              </p>
            </motion.div>
          </div>
        </section>

        {/* CTA Break */}
        <div className="py-12 flex justify-center">
          <CTAButton text="START YOUR STORY" source="About Bottom CTA" />
        </div>
      </div>
    </div>
  );
};
