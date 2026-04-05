import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MapPin, Menu, X } from 'lucide-react';
import { useBranch } from '../BranchContext';
import { BRANCHES } from '../constants';
import { motion } from 'motion/react';

export const Header = () => {
  const { activeBranch, setActiveBranch } = useBranch();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'PROGRAMS', path: '/programs' },
    { name: 'ABOUT', path: '/about' },
    { name: 'BRANCHES', path: '/branches' },
    { name: 'JOIN NOW', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-brand-black/90 backdrop-blur-md border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex flex-col leading-none">
            <span className="font-black text-2xl sm:text-3xl tracking-tighter italic text-white group-hover:text-brand-red transition-colors">
              TORQUE<span className="text-brand-red group-hover:text-white">FITNESS</span>
            </span>
            <span className="text-[8px] font-bold tracking-[0.4em] text-zinc-500 text-center">ELITE PERFORMANCE</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-bold tracking-widest transition-colors hover:text-brand-red ${
                location.pathname === link.path ? 'text-brand-red' : 'text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Branch Toggle & Contact */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="flex bg-zinc-900 p-1 rounded-none border border-zinc-800">
            {(['Baghajatin', 'Jadavpur'] as const).map((branch) => (
              <button
                key={branch}
                onClick={() => setActiveBranch(branch)}
                className={`px-4 py-1 text-xs font-bold transition-all ${
                  activeBranch === branch
                    ? 'bg-brand-red text-white'
                    : 'text-zinc-500 hover:text-white'
                }`}
              >
                {branch.toUpperCase()}
              </button>
            ))}
          </div>
          <a 
            href={`tel:${BRANCHES[activeBranch].phone.replace(/\s/g, '')}`}
            className="flex items-center gap-2 text-brand-red font-bold hover:text-white transition-colors"
          >
            <Phone size={18} />
            <span>{BRANCHES[activeBranch].phone}</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-20 left-0 w-full bg-zinc-950 border-b border-brand-red p-6"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-xl font-black italic tracking-tighter hover:text-brand-red transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-zinc-800" />
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-zinc-500 uppercase">Select Branch:</span>
                <div className="flex bg-zinc-900 p-1 border border-zinc-800">
                  {(['Baghajatin', 'Jadavpur'] as const).map((branch) => (
                    <button
                      key={branch}
                      onClick={() => setActiveBranch(branch)}
                      className={`px-4 py-1 text-xs font-bold transition-all ${
                        activeBranch === branch
                          ? 'bg-brand-red text-white'
                          : 'text-zinc-500'
                      }`}
                    >
                      {branch.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

import { AnimatePresence } from 'motion/react';
