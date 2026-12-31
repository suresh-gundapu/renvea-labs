'use client';

import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import RenveaLogo from './RenveaLogo';

const navLinks = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Estimate', href: '#estimate' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#F8FAFC]/10 bg-[#0B0F14]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        <a href="#top" aria-label="Renvea Labs Home">
          <RenveaLogo compact />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-300 hover:text-[#10B981] transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#estimate"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#10B981] text-[#0B0F14] text-sm font-semibold hover:bg-[#0ea572] transition-colors"
          >
            Start a Project <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-lg border border-[#F8FAFC]/10 text-[#F8FAFC]"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#F8FAFC]/10 bg-[#0B0F14] px-5 py-5 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-sm font-medium text-slate-200 hover:text-[#10B981]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#estimate"
            onClick={() => setOpen(false)}
            className="inline-flex w-full justify-center items-center gap-2 px-5 py-3 rounded-lg bg-[#10B981] text-[#0B0F14] text-sm font-semibold"
          >
            Start a Project <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}