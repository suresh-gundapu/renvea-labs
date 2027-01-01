'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSlide {
  badge: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  ctaPrimary: string;
  ctaHref: string;
}

const slides: HeroSlide[] = [
  {
    badge: 'Intelligent Craft. Digital Growth.',
    titleLine1: 'Digital Products Engineered for',
    titleHighlight: 'Unfair Growth.',
    description:
      'Renvea Labs builds custom high-speed websites, Android & iOS mobile apps, 24/7 AI assistants, and sharp brand systems — launched in 7-day sprints.',
    ctaPrimary: 'Start Your Project',
    ctaHref: '#estimate',
  },
  {
    badge: '24/7 AI Agents & Automation',
    titleLine1: 'Smart AI Chatbots That',
    titleHighlight: 'Close Clients 24/7.',
    description:
      'Automate customer queries, qualify leads, and route bookings straight to WhatsApp with custom AI assistants trained on your exact business.',
    ctaPrimary: 'Build Your AI Bot',
    ctaHref: '#estimate',
  },
  {
    badge: 'Web, Mobile Apps & Razorpay',
    titleLine1: 'High-Speed Web & Mobile',
    titleHighlight: 'Built to Convert.',
    description:
      'From luxury Next.js platforms and Razorpay live checkouts to installable PWAs and Android/iOS apps — engineered clean with zero templates.',
    ctaPrimary: 'Explore Packages',
    ctaHref: '#pricing',
  },
];

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
  isStarFlare: boolean;
}

interface LightStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

export default function CinematicHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const [videoReady, setVideoReady] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto-advance hero carousel every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // 60fps Luminous Emerald & White Sparkles + Highlight Beams Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const palette = ['#10B981', '#34D399', '#6EE7B7', '#A7F3D0', '#F8FAFC'];
    let particles: SparkleParticle[] = [];
    let streaks: LightStreak[] = [];

    const initScene = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 55 : 95;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.18 - Math.random() * 0.45,
        size: 1.1 + Math.random() * 2.4,
        baseAlpha: 0.3 + Math.random() * 0.65,
        twinkleSpeed: 0.02 + Math.random() * 0.045,
        phase: Math.random() * Math.PI * 2,
        color: palette[Math.floor(Math.random() * palette.length)],
        isStarFlare: Math.random() > 0.72,
      }));

      streaks = Array.from({ length: 4 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.75,
        len: 70 + Math.random() * 110,
        speed: 3.5 + Math.random() * 3.5,
        alpha: 0,
      }));
    };

    initScene();
    window.addEventListener('resize', initScene);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };
    const onMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    let t = 0;

    const render = () => {
      t += 0.01;
      ctx.fillStyle = '#0B0F14';
      ctx.fillRect(0, 0, width, height);

      // 1. Volumetric emerald ambient highlight orbs
      const orbs = [
        {
          x: width * (0.25 + 0.16 * Math.sin(t * 0.8)),
          y: height * (0.34 + 0.14 * Math.cos(t * 0.65)),
          r: Math.max(width, height) * 0.44,
          color: 'rgba(16, 185, 129, 0.17)',
        },
        {
          x: width * (0.76 + 0.14 * Math.cos(t * 0.6)),
          y: height * (0.62 + 0.14 * Math.sin(t * 0.85)),
          r: Math.max(width, height) * 0.46,
          color: 'rgba(6, 95, 70, 0.24)',
        },
        {
          x: width * (0.5 + 0.18 * Math.sin(t * 0.45 + 1.2)),
          y: height * (0.24 + 0.1 * Math.cos(t * 0.55)),
          r: Math.max(width, height) * 0.32,
          color: 'rgba(110, 231, 183, 0.10)',
        },
      ];

      orbs.forEach((orb) => {
        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, 'rgba(11, 15, 20, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      });

      // 2. Flowing silk emerald energy wave lines
      for (let w = 0; w < 4; w++) {
        ctx.beginPath();
        const baseY = height * (0.44 + w * 0.09);
        for (let x = 0; x <= width; x += 20) {
          const y =
            baseY +
            Math.sin(x * 0.0026 + t * (1.2 + w * 0.2) + w) * (28 + w * 8) +
            Math.cos(x * 0.0016 - t * 0.75 + w) * 18;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(16, 185, 129, ${0.13 - w * 0.02})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // 3. Diagonal glowing highlight streaks
      streaks.forEach((s) => {
        if (s.alpha <= 0.01 && Math.random() < 0.008) {
          s.x = Math.random() * width * 0.85;
          s.y = Math.random() * height * 0.55;
          s.alpha = 0.65;
        }
        if (s.alpha > 0.01) {
          s.x += s.speed;
          s.y += s.speed * 0.38;
          s.alpha *= 0.965;

          const grad = ctx.createLinearGradient(
            s.x,
            s.y,
            s.x - s.len,
            s.y - s.len * 0.38
          );
          grad.addColorStop(0, `rgba(167, 243, 208, ${s.alpha})`);
          grad.addColorStop(0.4, `rgba(16, 185, 129, ${s.alpha * 0.55})`);
          grad.addColorStop(1, 'rgba(16, 185, 129, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.len, s.y - s.len * 0.38);
          ctx.stroke();
        }
      });

      // 4. Shimmering luminous sparkles + cursor highlight boost
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.twinkleSpeed;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.hypot(dx, dy);
        const mouseBoost = dist < 170 ? (1 - dist / 170) * 0.85 : 0;

        const twinkle = 0.45 + 0.55 * Math.sin(p.phase);
        const alpha = Math.min(1, p.baseAlpha * twinkle + mouseBoost);
        const radius = p.size + mouseBoost * 1.5;

        // Soft emerald halo around every sparkle
        const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius * 5.2);
        halo.addColorStop(0, `rgba(16, 185, 129, ${alpha * 0.55})`);
        halo.addColorStop(1, 'rgba(16, 185, 129, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 5.2, 0, Math.PI * 2);
        ctx.fill();

        // Crisp glowing sparkle core
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();

        // Subtle cross-glint flare on brighter sparkles
        if (p.isStarFlare && alpha > 0.65) {
          const glint = radius * 3.8;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x - glint, p.y);
          ctx.lineTo(p.x + glint, p.y);
          ctx.moveTo(p.x, p.y - glint);
          ctx.lineTo(p.x, p.y + glint);
          ctx.stroke();
        }
        ctx.restore();

        // Highlight web connection near cursor
        if (dist < 130) {
          ctx.strokeStyle = `rgba(52, 211, 153, ${(1 - dist / 130) * 0.25})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mx, my);
          ctx.stroke();
        }
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', initScene);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  const current = slides[activeSlide];

  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % slides.length);

  return (
    <section className="relative min-h-screen pt-20 w-full flex flex-col justify-between overflow-hidden border-b border-[#F8FAFC]/10">
      {/* LAYER 1: 60fps Luminous Emerald Sparkles & Highlight Beams Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      />

      {/* LAYER 2: Optional MP4 Video Overlay (/public/hero.mp4) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onCanPlay={() => setVideoReady(true)}
        className={`pointer-events-none absolute inset-0 w-full h-full object-cover mix-blend-screen transition-opacity duration-1000 ${
          videoReady ? 'opacity-35' : 'opacity-0'
        }`}
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* LAYER 3: Deep Obsidian Vignette & Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0F14]/70 via-[#0B0F14]/25 to-[#0B0F14]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 arch-grid opacity-45"
      />

      {/* CENTER CAROUSEL CONTENT */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-5 sm:px-8 py-16 lg:py-24">
        <div
          key={activeSlide}
          className="max-w-5xl mx-auto text-center space-y-7 transition-all duration-700 ease-out"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#10B981]/45 bg-[#0B0F14]/75 backdrop-blur-md shadow-[0_0_25px_rgba(16,185,129,0.2)]">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span className="font-mono-code text-[11px] sm:text-xs text-[#10B981] tracking-[0.22em] uppercase">
              {current.badge}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl xl:text-[78px] font-bold tracking-tight leading-[1.05] text-[#F8FAFC] drop-shadow-[0_6px_30px_rgba(0,0,0,0.65)]">
            {current.titleLine1} <br className="hidden sm:block" />
            <span className="text-emerald-shimmer">{current.titleHighlight}</span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            {current.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={current.ctaHref}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-lg bg-[#10B981] text-[#0B0F14] font-semibold text-sm sm:text-base hover:bg-[#0ea572] hover:scale-[1.02] transition-all shadow-[0_0_38px_rgba(16,185,129,0.42)]"
            >
              {current.ctaPrimary} <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-lg border border-[#F8FAFC]/20 bg-[#0B0F14]/70 backdrop-blur-md text-[#F8FAFC] font-medium text-sm sm:text-base hover:border-[#10B981]/60 hover:bg-[#111821]/85 transition-all"
            >
              View Live Work
            </a>
          </div>

          {/* Carousel Controls & Glowing Progress Indicators */}
          <div className="pt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="p-2 rounded-full border border-[#F8FAFC]/15 bg-[#0B0F14]/70 text-slate-300 hover:border-[#10B981] hover:text-[#10B981] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {slides.map((slide, idx) => (
                <button
                  key={slide.badge}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                    idx === activeSlide
                      ? 'w-10 bg-[#10B981] shadow-[0_0_12px_rgba(16,185,129,0.8)]'
                      : 'w-2.5 bg-[#F8FAFC]/25 hover:bg-[#F8FAFC]/50'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="p-2 rounded-full border border-[#F8FAFC]/15 bg-[#0B0F14]/70 text-slate-300 hover:border-[#10B981] hover:text-[#10B981] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM CAPABILITY BAR + SCROLL CUE */}
      <div className="relative z-10 border-t border-[#F8FAFC]/10 bg-[#0B0F14]/75 backdrop-blur-md">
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