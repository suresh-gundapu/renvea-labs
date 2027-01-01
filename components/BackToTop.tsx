'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function FloatingBackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to Top"
      className="fixed bottom-5 left-5 z-40 w-11 h-11 rounded-full border border-[#10B981]/45 bg-[#0B0F14]/90 backdrop-blur-xl text-[#10B981] flex items-center justify-center shadow-[0_8px_28px_rgba(0,0,0,0.55)] hover:bg-[#10B981] hover:text-[#0B0F14] hover:-translate-y-1 transition-all cursor-pointer"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}

export function FooterBackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#10B981]/35 bg-[#111821] text-xs font-mono-code text-[#10B981] hover:bg-[#10B981] hover:text-[#0B0F14] transition-all cursor-pointer"
    >
      <span>Back to Top</span>
      <ArrowUp className="w-3.5 h-3.5" />
    </button>
  );
}