'use client';

import { useEffect, useState } from 'react';

export default function LaunchCurtain() {
  const [phase, setPhase] = useState<'drawing' | 'lifting' | 'done'>('drawing');

  useEffect(() => {
    const liftTimer = setTimeout(() => setPhase('lifting'), 1350);
    const doneTimer = setTimeout(() => setPhase('done'), 2050);

    return () => {
      clearTimeout(liftTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] bg-[#0B0F14] flex flex-col items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        phase === 'lifting' ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {/* Subtle architectural emerald center glow */}
      <div className="pointer-events-none absolute w-[360px] h-[360px] rounded-full bg-[#10B981]/12 blur-[110px]" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Locked Hexagonal R Monogram */}
        <svg
          width="96"
          height="96"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Open-corner Pure White Hexagonal Frame */}
          <path
            d="M53 33V45L32 57L11 45V19L28 9.2"
            stroke="#F8FAFC"
            strokeWidth="3.2"
            strokeLinecap="square"
            strokeLinejoin="miter"
            className="animate-hex-draw"
          />
          {/* Sharp Emerald Green Top-Right Corner Accent */}
          <path
            d="M34 8L53 19V27"
            stroke="#10B981"
            strokeWidth="3.6"
            strokeLinecap="square"
            strokeLinejoin="miter"
            className="animate-accent-draw"
          />
          {/* Geometric Pure White Letter R */}
          <path
            d="M23.5 44V20H34.2C39 20 42 22.7 42 27C42 30.5 39.8 32.9 36.2 33.7L42.8 44H36.6L30.8 34.3H29V44H23.5ZM29 29.8H33.8C35.8 29.8 37.1 28.7 37.1 27C37.1 25.3 35.8 24.3 33.8 24.3H29V29.8Z"
            fill="#F8FAFC"
            className="animate-logo-pop"
          />
        </svg>

        {/* Wordmark Lockup */}
        <div className="mt-5 text-center animate-logo-pop">
          <div className="font-heading text-2xl sm:text-3xl font-bold tracking-[0.22em] text-[#F8FAFC]">
            RENVEA
          </div>
          <div className="font-mono-code text-xs font-medium tracking-[0.48em] text-[#10B981] mt-1.5">
            LABS
          </div>
        </div>

        {/* Minimal Razor Progress Line */}
        <div className="mt-7 w-40 h-[2px] bg-[#F8FAFC]/10 overflow-hidden rounded-full">
          <div className="w-full h-full bg-[#10B981] animate-curtain-bar" />
        </div>
      </div>
    </div>
  );
}