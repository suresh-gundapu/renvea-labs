'use client';

import { useEffect, useState } from 'react';
import {
  Activity,
  Bot,
  Check,
  Code2,
  Globe,
  Lock,
  MessageSquare,
  Rocket,
  Smartphone,
  Terminal,
  Zap,
} from 'lucide-react';

interface Scenario {
  id: string;
  label: string;
  clientName: string;
  clientMessage: string;
  domain: string;
  heroTitle: string;
  heroSubtitle: string;
  metricLeft: string;
  metricRight: string;
  buildSteps: string[];
  mobileToast: string;
}

const scenarios: Scenario[] = [
  {
    id: 'academy',
    label: 'Academy + AI',
    clientName: 'Founder • Coaching Institute',
    clientMessage:
      'Hi Renvea Labs, I need a luxury website with a 24/7 AI Tutor & Razorpay checkout.',
    domain: 'spokenenglishkalki.in',
    heroTitle: 'Speak English with Confidence',
    heroSubtitle: 'AI Practice Coach • Instant E-Book Payments',
    metricLeft: '99/100 Speed',
    metricRight: 'AI Coach Active',
    buildSteps: [
      'Architecting dark-mode luxury UI',
      'Connecting 24/7 Gemini AI Tutor API',
      'Activating Razorpay live checkout',
      'Deploying to global edge network',
    ],
    mobileToast: 'New Order: ₹299 Paid via UPI',
  },
  {
    id: 'clinic',
    label: 'Dental Clinic',
    clientName: 'Director • Healthcare Clinic',
    clientMessage:
      'Can you build a modern clinic website with instant WhatsApp appointment booking?',
    domain: 'apexdentalcare.in',
    heroTitle: 'Precision Dental & Implant Studio',
    heroSubtitle: '1-Tap Slot Booking • Local Google SEO',
    metricLeft: '3x More Calls',
    metricRight: 'SEO Indexed',
    buildSteps: [
      'Designing clinical trust layout',
      'Wiring instant WhatsApp slot picker',
      'Injecting Google Maps local schema',
      'Launching HTTPS production site',
    ],
    mobileToast: 'Slot Booked: Tomorrow 11:00 AM',
  },
  {
    id: 'app',
    label: 'Mobile App',
    clientName: 'Founder • D2C Brand',
    clientMessage:
      'We want an Android & iOS mobile app plus custom branding for our 2027 launch.',
    domain: 'app.yourbrand.in',
    heroTitle: 'Smart Commerce Mobile Suite',
    heroSubtitle: 'Android & iOS App • Automated Orders',
    metricLeft: 'Android & iOS',
    metricRight: 'Live APIs',
    buildSteps: [
      'Crafting geometric brand identity',
      'Engineering cross-platform app UI',
      'Linking cloud backend & UPI APIs',
      'Packaging Play Store release build',
    ],
    mobileToast: 'Push Sent: Launch Offer Live',
  },
];

const stages = [
  { id: 0, label: '01 Client Ask', icon: MessageSquare },
  { id: 1, label: '02 We Build', icon: Code2 },
  { id: 2, label: '03 Live Launch', icon: Rocket },
];

export default function HeroBuildShowcase() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const [checkedSteps, setCheckedSteps] = useState(0);

  const current = scenarios[scenarioIdx];

  // Auto-cycle stages: 0 (Client Ask) -> 1 (Building) -> 2 (Live Reveal) -> Next Scenario
  useEffect(() => {
    setCheckedSteps(0);

    if (stage === 0) {
      const t = setTimeout(() => setStage(1), 2400);
      return () => clearTimeout(t);
    }

    if (stage === 1) {
      const stepTimers = [
        setTimeout(() => setCheckedSteps(1), 450),
        setTimeout(() => setCheckedSteps(2), 1000),
        setTimeout(() => setCheckedSteps(3), 1550),
        setTimeout(() => setCheckedSteps(4), 2100),
        setTimeout(() => setStage(2), 2650),
      ];
      return () => stepTimers.forEach(clearTimeout);
    }

    if (stage === 2) {
      const t = setTimeout(() => {
        setScenarioIdx((prev) => (prev + 1) % scenarios.length);
        setStage(0);
      }, 4200);
      return () => clearTimeout(t);
    }
  }, [stage, scenarioIdx]);

  const handleSelectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setStage(0);
  };

  return (
    <div className="relative">
      {/* Subtle Ambient Emerald Halo */}
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#10B981]/12 blur-2xl opacity-75" />

      <div className="relative rounded-2xl border border-[#10B981]/30 bg-[#111821]/95 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.65)] overflow-hidden">
        {/* Top Window Chrome + Interactive Industry Tabs */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[#F8FAFC]/10 bg-[#0B0F14]/90 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            <span className="ml-2 font-mono-code text-[11px] text-slate-400">
              renvea.live-engine
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {scenarios.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScenario(idx)}
                className={`font-mono-code text-[10px] px-2.5 py-1 rounded-md transition-all ${
                  scenarioIdx === idx
                    ? 'bg-[#10B981] text-[#0B0F14] font-semibold'
                    : 'bg-[#111821] text-slate-400 hover:text-[#F8FAFC] border border-[#F8FAFC]/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Step Animated Pipeline Header */}
        <div className="grid grid-cols-3 border-b border-[#F8FAFC]/10 bg-[#0B0F14]/50">
          {stages.map((s) => {
            const Icon = s.icon;
            const active = stage === s.id;
            const done = stage > s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStage(s.id as 0 | 1 | 2)}
                className={`py-2.5 px-2 flex items-center justify-center gap-1.5 font-mono-code text-[10px] sm:text-[11px] transition-all border-b-2 ${
                  active
                    ? 'border-[#10B981] text-[#10B981] bg-[#10B981]/10 font-semibold'
                    : done
                    ? 'border-[#10B981]/40 text-slate-300'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>

        {/* Stage Viewport (Fixed Height for Smooth Transitions) */}
        <div className="p-5 sm:p-6 min-h-[315px] flex flex-col justify-between relative overflow-hidden">
          {/* STAGE 0: CUSTOMER REQUESTS */}
          {stage === 0 && (
            <div key={`stage0-${current.id}`} className="animate-stage-in space-y-5 my-auto">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#0B0F14] border border-[#F8FAFC]/15 flex items-center justify-center text-xs font-mono-code text-[#F8FAFC] flex-shrink-0">
                  CL
                </div>
                <div className="flex-1 rounded-2xl rounded-tl-sm bg-[#0B0F14] border border-[#F8FAFC]/15 p-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                      {current.clientName}
                    </span>
                    <span className="font-mono-code text-[10px] text-[#10B981]">Just now</span>
                  </div>
                  <p className="text-sm text-[#F8FAFC] leading-relaxed">
                    &ldquo;{current.clientMessage}&rdquo;
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#10B981]/15 border border-[#10B981]/40 p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                    <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#10B981] font-semibold">
                      Renvea Labs Studio
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#F8FAFC]">
                    Request locked. Spinning up custom architecture, AI assistant &amp; live
                    deployment now...
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 1: LIVE ENGINEERING & AI BUILD */}
          {stage === 1 && (
            <div key={`stage1-${current.id}`} className="animate-stage-in space-y-4 my-auto relative">
              {/* Emerald Scanning Laser Beam */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-[#10B981]/15 to-transparent animate-scan" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono-code text-xs text-[#10B981]">
                  <Terminal className="w-4 h-4" />
                  <span>building {current.domain}...</span>
                </div>
                <span className="font-mono-code text-[11px] text-slate-400">
                  {Math.min(checkedSteps * 25, 100)}%
                </span>
              </div>

              {/* Animated Progress Bar */}
              <div className="w-full h-1.5 rounded-full bg-[#0B0F14] overflow-hidden border border-[#F8FAFC]/10">
                <div className="h-full bg-[#10B981] rounded-full animate-progress" />
              </div>

              {/* Live Checkable Engineering Tasks */}
              <div className="space-y-2.5 pt-1">
                {current.buildSteps.map((step, i) => {
                  const done = checkedSteps > i;
                  return (
                    <div
                      key={step}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border transition-all duration-300 ${
                        done
                          ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#F8FAFC]'
                          : 'border-[#F8FAFC]/10 bg-[#0B0F14]/70 text-slate-500'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-xs font-mono-code">
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center ${
                            done
                              ? 'bg-[#10B981] text-[#0B0F14]'
                              : 'border border-slate-600'
                          }`}
                        >
                          {done && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </span>
                        {step}
                      </span>
                      <span className="font-mono-code text-[10px] text-[#10B981]">
                        {done ? 'DONE' : '...'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STAGE 2: LIVE LAUNCHED WEBSITE + MOBILE PREVIEW */}
          {stage === 2 && (
            <div key={`stage2-${current.id}`} className="animate-stage-in space-y-4 my-auto">
              {/* Mini Live Browser Mockup */}
              <div className="rounded-xl border border-[#10B981]/45 bg-[#0B0F14] overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.14)]">
                {/* Browser Address Bar */}
                <div className="px-3.5 py-2 border-b border-[#F8FAFC]/10 bg-[#111821] flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-mono-code text-[10px] text-[#10B981]">
                    <Lock className="w-3 h-3" />
                    <span>https://{current.domain}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#10B981]/20 text-[#10B981] font-mono-code text-[9px] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                    LIVE
                  </span>
                </div>

                {/* Mini Hero Inside Preview */}
                <div className="p-4 arch-grid relative">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <span className="font-mono-code text-[9px] uppercase tracking-widest text-[#10B981]">
                        Delivered by Renvea Labs
                      </span>
                      <h4 className="font-heading text-base sm:text-lg font-bold text-[#F8FAFC] leading-snug">
                        {current.heroTitle}
                      </h4>
                      <p className="text-[11px] text-slate-400">{current.heroSubtitle}</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#10B981]/15 border border-[#10B981]/40 flex items-center justify-center text-[#10B981] flex-shrink-0 animate-float">
                      {current.id === 'app' ? (
                        <Smartphone className="w-5 h-5" />
                      ) : current.id === 'academy' ? (
                        <Bot className="w-5 h-5" />
                      ) : (
                        <Globe className="w-5 h-5" />
                      )}
                    </div>
                  </div>

                  {/* Mini Live Metrics Row */}
                  <div className="mt-4 pt-3 border-t border-[#F8FAFC]/10 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#111821] border border-[#F8FAFC]/10 font-mono-code text-[10px] text-[#F8FAFC]">
                        <Zap className="w-3 h-3 text-[#10B981]" /> {current.metricLeft}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#111821] border border-[#F8FAFC]/10 font-mono-code text-[10px] text-[#10B981]">
                        <Activity className="w-3 h-3" /> {current.metricRight}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Live Conversion Toast */}
              <div className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-[#10B981]/35 bg-[#10B981]/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
                  <span className="text-xs font-medium text-[#F8FAFC]">{current.mobileToast}</span>
                </div>
                <span className="font-mono-code text-[10px] text-[#10B981]">7 DAYS</span>
              </div>
            </div>
          )}

          {/* Bottom Engine Status Strip */}
          <div className="mt-5 pt-3.5 border-t border-[#F8FAFC]/10 flex items-center justify-between text-[11px] font-mono-code text-slate-400">
            <span>Status: Accepting Jan 2027 Projects</span>
            <a href="mailto:renvealabs@gmail.com" className="text-[#10B981] hover:underline">
              renvealabs@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}