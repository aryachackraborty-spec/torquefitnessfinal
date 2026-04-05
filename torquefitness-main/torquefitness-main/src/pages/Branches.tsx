import React from 'react';
import { motion } from 'motion/react';
import { BRANCHES } from '../constants';
import { CTAButton } from '../components/CTAButton';
import { MapPin, Phone, Clock, Instagram } from 'lucide-react';

export const Branches = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter mb-4">OUR <span className="text-brand-red">LOCATIONS</span></h1>
          <p className="text-zinc-500 uppercase tracking-widest text-sm">Find the Torque Fitness nearest to you</p>
        </div>

        <div className="space-y-32">
          {(Object.keys(BRANCHES) as Array<keyof typeof BRANCHES>).map((key, i) => {
            const branch = BRANCHES[key];
            return (
              <motion.section 
                key={key}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12"
              >
                <div className={`${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
                  <h2 className="text-4xl font-black italic mb-8 text-brand-red uppercase">{branch.name}</h2>
                  <div className="space-y-6 mb-10">
                    <div className="flex items-start gap-4">
                      <MapPin className="text-brand-red shrink-0" size={24} />
                      <p className="text-zinc-400 text-lg">{branch.address}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <Phone className="text-brand-red shrink-0" size={24} />
                      <a href={`tel:${branch.phone}`} className="text-white text-xl font-bold hover:text-brand-red transition-colors">
                        {branch.phone}
                      </a>
                    </div>
                    <div className="flex items-start gap-4">
                      <Clock className="text-brand-red shrink-0" size={24} />
                      <div>
                        <p className="text-white font-bold uppercase text-sm mb-1">Training Hours</p>
                        <p className="text-zinc-500 text-sm">Mon - Sat: 6:00 AM - 10:00 PM</p>
                        <p className="text-zinc-500 text-sm">Sun: 8:00 AM - 12:00 PM</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <CTAButton text="VISIT BRANCH" source={`Branch: ${branch.name}`} />
                    <a 
                      href={branch.instagram} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 border-2 border-zinc-800 px-8 py-4 font-bold uppercase tracking-widest hover:border-brand-red transition-all"
                    >
                      <Instagram size={20} />
                      Instagram
                    </a>
                  </div>
                </div>
                <div className={`h-[400px] bg-zinc-900 border border-zinc-800 ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                  <iframe 
                    src={branch.mapUrl}
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale contrast-125 invert"
                  />
                </div>
              </motion.section>
            );
          })}
        </div>

        {/* CTA Break */}
        <div className="py-20 flex justify-center">
          <CTAButton source="Branches Bottom CTA" />
        </div>
      </div>
    </div>
  );
};
