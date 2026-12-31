'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function CinematicHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  // Built-in 60fps dark-emerald fluid aurora canvas (plays seamlessly until /public/hero.mp4 loads)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let t = 0;
    const render = () => {
      t += 0.008;
      ctx.fillStyle = '#0B0F14';
      ctx.fillRect(0, 0, width, height);

      // Slow cinematic drifting emerald & deep teal volumetric light orbs
      const orbs = [
        {
          x: width * (0.28 + 0.16 * Math.sin(t * 0.85)),
          y: height * (0.35 + 0.14 * Math.cos(t * 0.7)),
          r: Math.max(width, height) * 0.42,
          color: 'rgba(16, 185, 129, 0.16)',
        },
        {
          x: width * (0.74 + 0.14 * Math.cos(t * 0.65)),
          y: height * (0.62 + 0.15 * Math.sin(t * 0.9)),
          r: Math.max(width, height) * 0.46,
          color: 'rgba(6, 95, 70, 0.22)',
        },
        {
          x: width * (0.5 + 0.2 * Math.sin(t * 0.45 + 1.5)),
          y: height * (0.22 + 0.1 * Math.cos(t * 0.55)),
          r: Math.max(width, height) * 0.3,
          color: 'rgba(52, 211, 153, 0.09)',
        },
      ];

      orbs.forEach((orb) => {
        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, 'rgba(11, 15, 20, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      });

      // Flowing architectural emerald silk wave lines
      for (let w = 0; w < 5; w++) {
        ctx.beginPath();
        const baseY = height * (0.42 + w * 0.085);
        for (let x = 0; x <= width; x += 18) {
          const y =
            baseY +
            Math.sin(x * 0.0028 + t * (1.2 + w * 0.18) + w) * (32 + w * 8) +
            Math.cos(x * 0.0015 - t * 0.8 + w * 0.7) * 22;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(16, 185, 129, ${0.14 - w * 0.02})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-5rem)] w-full flex flex-col justify-between overflow-hidden border-b border-[#F8FAFC]/10">
      {/* LAYER 1: Built-in 60fps Cinematic Fluid Canvas Fallback */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover"
      />

      {/* LAYER 2: Full-Screen Cinematic MP4 Background Video (/public/hero.mp4) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onCanPlay={() => setVideoReady(true)}
        className={`pointer-events-none absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
          videoReady ? 'opacity-55' : 'opacity-0'
        }`}
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* LAYER 3: Deep Obsidian Architectural Vignette & Subtle Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0F14]/80 via-[#0B0F14]/45 to-[#0B0F14]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 arch-grid opacity-55"
      />

      {/* CENTER EDITORIAL CONTENT */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-5 sm:px-8 py-20 lg:py-24">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#10B981]/40 bg-[#0B0F14]/70 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span className="font-mono-code text-[11px] sm:text-xs text-[#10B981] tracking-[0.22em] uppercase">
              Intelligent Craft. Digital Growth.
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl xl:text-[78px] font-bold tracking-tight leading-[1.04] text-[#F8FAFC]">
            Digital Products Engineered <br className="hidden sm:block" />
            for <span className="text-emerald-shimmer">Unfair Growth.</span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            <strong className="text-[#F8FAFC]">Renvea Labs</strong> builds custom high-speed
            websites, Android &amp; iOS mobile apps, 24/7 AI assistants, and unmistakable brand
            identities — launched in 7-day sprints.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#estimate"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-lg bg-[#10B981] text-[#0B0F14] font-semibold text-sm sm:text-base hover:bg-[#0ea572] hover:scale-[1.02] transition-all shadow-[0_0_35px_rgba(16,185,129,0.35)]"
            >
              Start Your Project <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-lg border border-[#F8FAFC]/20 bg-[#0B0F14]/65 backdrop-blur-md text-[#F8FAFC] font-medium text-sm sm:text-base hover:border-[#10B981]/60 hover:bg-[#111821]/80 transition-all"
            >
              View Live Work
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM CINEMATIC CAPABILITY BAR + SCROLL CUE */}
      <div className="relative z-10 border-t border-[#F8FAFC]/10 bg-[#0B0F14]/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2 font-mono-code text-[11px] text-slate-300">
            <span>
              <strong className="text-[#10B981]">01</strong> Custom Websites
            </span>
            <span>
              <strong className="text-[#10B981]">02</strong> Mobile Apps
            </span>
            <span>
              <strong className="text-[#10B981]">03</strong> AI Automation
            </span>
            <span>
              <strong className="text-[#10B981]">04</strong> Brand Systems
            </span>
          </div>

          <a
            href="#capabilities"
            className="inline-flex items-center gap-3 font-mono-code text-[10px] tracking-[0.25em] uppercase text-slate-400 hover:text-[#10B981] transition-colors"
          >
            <span>Scroll</span>
            <span className="w-[1px] h-6 bg-[#F8FAFC]/20 relative overflow-hidden">
              <span className="absolute inset-x-0 top-0 h-3 bg-[#10B981] animate-scroll-drop" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}