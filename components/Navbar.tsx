'use client';

import { useEffect, useState } from 'react';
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
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#F8FAFC]/10 bg-[#0B0F14]/85 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      {/* Razor-thin Emerald Scroll Progress Laser */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#059669] via-[#10B981] to-[#6EE7B7] transition-[width] duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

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
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#10B981] text-[#0B0F14] text-sm font-semibold hover:bg-[#0ea572] hover:shadow-[0_0_24px_rgba(16,185,129,0.4)] transition-all"
          >
            Start a Project <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-lg border border-[#F8FAFC]/15 bg-[#0B0F14]/70 text-[#F8FAFC]"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#F8FAFC]/10 bg-[#0B0F14]/95 backdrop-blur-xl px-5 py-5 space-y-4">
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