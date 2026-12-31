'use client';

import { useEffect, useRef, useState } from 'react';

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function SpotlightHero({ children }: { children: React.ReactNode }) {
  const [pos, setPos] = useState({ x: 65, y: 35 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      onMouseMove={handleMove}
      className="relative overflow-hidden border-b border-[#F8FAFC]/10 arch-grid"
    >
      {/* Interactive Cursor-Tracking Emerald Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(640px circle at ${pos.x}% ${pos.y}%, rgba(16, 185, 129, 0.13), transparent 55%)`,
        }}
      />
      {children}
    </section>
  );
}

const marqueeItems = [
  'CUSTOM NEXT.JS WEBSITES',
  'ANDROID & iOS MOBILE APPS',
  '24/7 AI CHATBOTS & AGENTS',
  'RAZORPAY LIVE CHECKOUT',
  '7-DAY LAUNCH SPRINTS',
  'DIGITAL BRAND SYSTEMS',
  'PWA INSTALLABLE APPS',
  'HIGH-CONVERSION UI/UX',
];

export function MarqueeRibbon() {
  return (
    <div className="border-b border-[#F8FAFC]/10 bg-[#0E141B] py-4 overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-8">
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-mono-code text-xs tracking-[0.22em] text-slate-300">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
          </div>
        ))}
      </div>
    </div>
  );
}