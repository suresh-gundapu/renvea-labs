'use client';

import { useEffect, useRef, useState } from 'react';
import { Power, Rocket } from 'lucide-react';

export default function LaunchCeremony() {
  const [stage, setStage] = useState<'ready' | 'countdown' | 'celebrating' | 'done'>('ready');
  const [count, setCount] = useState(3);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleLaunchClick = () => {
    if (stage !== 'ready') return;
    setStage('countdown');
    setCount(3);
  };

  // 3-2-1 Countdown sequence
  useEffect(() => {
    if (stage !== 'countdown') return;

    if (count > 1) {
      const t = setTimeout(() => setCount((c) => c - 1), 750);
      return () => clearTimeout(t);
    }

    const launchTimer = setTimeout(() => setStage('celebrating'), 750);
    return () => clearTimeout(launchTimer);
  }, [stage, count]);

  // Emerald & White geometric ribbon celebration + curtain lift
  useEffect(() => {
    if (stage !== 'celebrating') return;

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const colors = ['#10B981', '#34D399', '#F8FAFC', '#059669', '#A7F3D0'];
        const particles = Array.from({ length: 130 }, () => {
          const angle = Math.random() * Math.PI * 2;
          const speed = 4 + Math.random() * 11;
          return {
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 4,
            w: 6 + Math.random() * 8,
            h: 3 + Math.random() * 5,
            rot: Math.random() * Math.PI,
            vRot: (Math.random() - 0.5) * 0.25,
            color: colors[Math.floor(Math.random() * colors.length)],
            alpha: 1,
          };
        });

        let animId = 0;
        const animate = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          particles.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.22;
            p.vx *= 0.99;
            p.rot += p.vRot;
            p.alpha = Math.max(0, p.alpha - 0.008);

            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
          });
          animId = requestAnimationFrame(animate);
        };
        animate();

        const doneTimer = setTimeout(() => {
          cancelAnimationFrame(animId);
          setStage('done');
        }, 1900);

        return () => {
          cancelAnimationFrame(animId);
          clearTimeout(doneTimer);
        };
      }
    }

    const fallbackTimer = setTimeout(() => setStage('done'), 1600);
    return () => clearTimeout(fallbackTimer);
  }, [stage]);

  if (stage === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-[120] bg-[#0B0F14] flex flex-col items-center justify-center px-6 overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        stage === 'celebrating' ? '-translate-y-full opacity-95' : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Background Architectural Grid + Ambient Emerald Glow */}
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-55" />
      <div className="pointer-events-none absolute w-[500px] h-[500px] rounded-full bg-[#10B981]/14 blur-[140px]" />

      {/* Celebration Confetti Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-30 w-full h-full"
      />

      <div className="relative z-20 max-w-xl w-full text-center flex flex-col items-center">
        {/* Locked Hexagonal R Monogram */}
        <svg
          width="88"
          height="88"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-5"
        >
          <path
            d="M34 8L53 19V27"
            stroke="#10B981"
            strokeWidth="3.8"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M53 33V45L32 57L11 45V19L28 9.2"
            stroke="#F8FAFC"
            strokeWidth="3.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M23.5 44V20H34.2C39 20 42 22.7 42 27C42 30.5 39.8 32.9 36.2 33.7L42.8 44H36.6L30.8 34.3H29V44H23.5ZM29 29.8H33.8C35.8 29.8 37.1 28.7 37.1 27C37.1 25.3 35.8 24.3 33.8 24.3H29V29.8Z"
            fill="#F8FAFC"
          />
        </svg>

        <div className="font-heading text-2xl sm:text-3xl font-bold tracking-[0.22em] text-[#F8FAFC]">
          RENVEA
        </div>
        <div className="font-mono-code text-xs font-medium tracking-[0.48em] text-[#10B981] mt-1">
          LABS
        </div>

        {/* STAGE 1: READY TO LAUNCH BUTTON */}
        {stage === 'ready' && (
          <div className="mt-10 space-y-7 flex flex-col items-center">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/10">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#10B981]">
                Official Launch Ceremony • Jan 1, 2027
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
                Intelligent Craft. Digital Growth.
              </h1>
              <p className="text-sm text-slate-400">
                Inaugurated by <strong className="text-[#F8FAFC]">Reena</strong> — Proprietor &amp;
                CEO, Renvea Labs
              </p>
            </div>

            {/* Grand Emerald Launch Trigger */}
            <button
              type="button"
              onClick={handleLaunchClick}
              className="group relative inline-flex items-center gap-3 px-9 py-5 rounded-2xl bg-[#10B981] text-[#0B0F14] font-heading font-bold text-base sm:text-lg tracking-wide shadow-[0_0_50px_rgba(16,185,129,0.45)] hover:bg-[#0ea572] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <Power className="w-5 h-5 stroke-[2.6]" />
              <span>LAUNCH RENVEA LABS</span>
              <Rocket className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>

            <p className="font-mono-code text-[11px] text-slate-500 tracking-wider">
              TAP TO UNVEIL RENVEA.IN LIVE
            </p>
          </div>
        )}

        {/* STAGE 2: 3-2-1 COUNTDOWN */}
        {stage === 'countdown' && (
          <div className="mt-12 space-y-4">
            <p className="font-mono-code text-xs uppercase tracking-[0.3em] text-[#10B981]">
              Going Live In
            </p>
            <div
              key={count}
              className="font-heading text-8xl sm:text-9xl font-bold text-[#F8FAFC] drop-shadow-[0_0_40px_rgba(16,185,129,0.5)] animate-pulse"
            >
              {count}
            </div>
          </div>
        )}

        {/* STAGE 3: WE ARE LIVE */}
        {stage === 'celebrating' && (
          <div className="mt-12 space-y-3">
            <p className="font-mono-code text-xs uppercase tracking-[0.3em] text-[#10B981]">
              Happy New Year 2027
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-[#10B981]">
              WE ARE LIVE!
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}