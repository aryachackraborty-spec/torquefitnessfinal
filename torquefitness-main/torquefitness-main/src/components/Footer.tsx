import React from 'react';
import { useBranch } from '../BranchContext';
import { BRANCHES } from '../constants';
import { Phone, Instagram, Facebook, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const { activeBranch } = useBranch();
  const branch = BRANCHES[activeBranch];

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'PROGRAMS', path: '/programs' },
    { name: 'ABOUT', path: '/about' },
    { name: 'BRANCHES', path: '/branches' },
    { name: 'JOIN NOW', path: '/contact' },
  ];

  return (
    <footer className="bg-zinc-950 pt-20 pb-32 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-2 mb-6 group">
            <div className="flex flex-col leading-none">
              <span className="font-black text-2xl tracking-tighter italic text-white group-hover:text-brand-red transition-colors">
                TORQUE<span className="text-brand-red group-hover:text-white">FITNESS</span>
              </span>
              <span className="text-[7px] font-bold tracking-[0.4em] text-zinc-500 text-center">ELITE PERFORMANCE</span>
            </div>
          </Link>
          <p className="text-zinc-500 text-sm leading-relaxed mb-6">
            Kolkata's premier elite performance facility. We don't just build bodies; we build warriors. Join the movement today.
          </p>
          <div className="flex gap-4">
            <a href={branch.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-zinc-900 flex items-center justify-center hover:bg-brand-red transition-colors">
              <Instagram size={20} />
            </a>
            <a href="https://www.facebook.com/torquefitness" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-zinc-900 flex items-center justify-center hover:bg-brand-red transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center hover:bg-brand-red transition-colors">
              <Youtube size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-black mb-8 tracking-[0.2em] uppercase text-xs border-b border-brand-red/30 pb-2 inline-block">
            NAVIGATION
          </h4>
          <ul className="space-y-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-zinc-500 text-sm font-bold uppercase tracking-wider hover:text-brand-red transition-all flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 bg-brand-red scale-0 group-hover:scale-100 transition-transform duration-300" />
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Active Branch Info */}
        <div>
          <h4 className="text-white font-black mb-8 tracking-[0.2em] uppercase text-xs border-b border-brand-red/30 pb-2 inline-block">
            CURRENT BRANCH
          </h4>
          <div className="space-y-6">
            <div>
              <p className="text-brand-red font-black italic text-lg mb-2 tracking-tighter uppercase">
                {branch.name}
              </p>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-[200px]">
                {branch.address}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={`tel:${branch.phone}`}
                className="inline-flex items-center gap-3 bg-zinc-900 border border-zinc-800 px-4 py-3 text-white font-black italic hover:bg-brand-red transition-all group"
              >
                <Phone size={16} className="text-brand-red group-hover:text-white transition-colors shrink-0" />
                <span className="text-sm tracking-tighter">{branch.phone}</span>
              </a>
              {branch.secondaryPhone && (
                <a
                  href={`tel:${branch.secondaryPhone}`}
                  className="inline-flex items-center gap-3 bg-zinc-900 border border-zinc-800 px-4 py-3 text-white font-black italic hover:bg-brand-red transition-all group"
                >
                  <Phone size={16} className="text-brand-red group-hover:text-white transition-colors shrink-0" />
                  <span className="text-sm tracking-tighter">{branch.secondaryPhone}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-bold mb-6 tracking-widest uppercase text-sm">Stay Updated</h4>
          <p className="text-zinc-500 text-sm mb-4">Get training tips and exclusive offers.</p>
          <form className="flex">
            <input
              type="email"
              placeholder="EMAIL"
              className="bg-zinc-900 border border-zinc-800 p-3 text-xs w-full focus:border-brand-red outline-none"
            />
            <button className="bg-brand-red px-4 text-white hover:bg-white hover:text-brand-red transition-colors">
              GO
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-zinc-600 text-[10px] tracking-widest uppercase">
          © 2024 TORQUE FITNESS KOLKATA. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-8 text-zinc-600 text-[10px] tracking-widest uppercase">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>

      {/* Mobile Sticky Call Button */}
      <div className="fixed bottom-0 left-0 w-full z-40 lg:hidden flex">
        <a
          href={`tel:${branch.phone}`}
          className="flex-1 bg-brand-red text-white font-black py-5 flex items-center justify-center gap-3 tracking-widest italic"
        >
          <Phone size={24} fill="white" />
          CALL NOW
        </a>
      </div>
    </footer>
  );
};
