import Navbar from '@/components/Navbar';
import RenveaLogo from '@/components/RenveaLogo';
import QuoteEstimator from '@/components/QuoteEstimator';
import HeroBuildShowcase from '@/components/HeroBuildShowcase';
import { MarqueeRibbon, Reveal, SpotlightHero } from '@/components/MotionReveal';
import {
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Cpu,
  Globe,
  Layers,
  Mail,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';

const capabilities = [
  {
    code: '01 / WEB',
    icon: Globe,
    title: 'Custom High-Speed Websites',
    desc: 'Next.js & cloud-architected web platforms engineered for sub-second speed, technical SEO, and luxury conversion.',
    tags: ['Next.js', 'SEO Ready', 'Razorpay'],
  },
  {
    code: '02 / MOBILE',
    icon: Smartphone,
    title: 'Mobile Apps (Android & iOS)',
    desc: 'Cross-platform native mobile apps and installable PWAs backed by scalable APIs and cloud databases.',
    tags: ['React Native', 'PWA', 'REST APIs'],
  },
  {
    code: '03 / AI',
    icon: Bot,
    title: 'AI Chatbots & Automation',
    desc: '24/7 custom AI assistants trained on your business data to answer customer queries, qualify leads, and book demos.',
    tags: ['Gemini AI', '24/7 Support', 'Lead Capture'],
  },
  {
    code: '04 / BRAND',
    icon: Layers,
    title: 'Digital Branding Systems',
    desc: 'Cohesive geometric logos, visiting cards, social launch kits, and typography systems that command authority.',
    tags: ['Identity', 'Print & Social', 'UI Systems'],
  },
];

const sprintSteps = [
  {
    step: 'DAY 01',
    title: 'You Share Your Vision',
    desc: 'A 15-minute WhatsApp or call brief. We lock your brand palette, features, and exact launch roadmap.',
    icon: MessageSquare,
  },
  {
    step: 'DAY 02–05',
    title: 'We Architect & Engineer',
    desc: 'Custom UI, mobile responsiveness, AI chatbot wiring, and payment integration built clean from scratch.',
    icon: Code2,
  },
  {
    step: 'DAY 06–07',
    title: 'Live Launch & Handover',
    desc: 'Domain SSL, Google Search Console indexing, speed audit, and launch posters ready to share.',
    icon: Rocket,
  },
];

const pricingTiers = [
  {
    name: 'Starter Brand',
    price: '₹9,999',
    tag: 'Local Businesses & Consultants',
    featured: false,
    features: [
      'Luxury 5-page responsive website',
      'Direct WhatsApp lead integration',
      'Google Maps & technical SEO setup',
      '1 Launch poster + visiting card design',
    ],
  },
  {
    name: 'Growth AI Pro',
    price: '₹19,999',
    tag: 'Most Popular',
    featured: true,
    features: [
      'Everything in Starter Brand',
      '24/7 Custom AI Website Assistant',
      'Interactive booking / quote flow',
      'Google Search Console & Analytics',
    ],
  },
  {
    name: 'Web + Payments + PWA',
    price: '₹34,999+',
    tag: 'Academies & E-Commerce',
    featured: false,
    features: [
      'Everything in Growth AI Pro',
      'Razorpay live payment gateway',
      'Custom admin / product dashboard',
      'Installable Mobile Web App (PWA)',
    ],
  },
  {
    name: 'Custom Mobile App Suite',
    price: '₹55,000+',
    tag: 'Android & iOS Full Product',
    featured: false,
    features: [
      'Android & iOS mobile application',
      'Custom cloud backend & APIs',
      'Push notifications & AI features',
      'Play Store deployment assistance',
    ],
  },
];

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-[#0B0F14] text-[#F8FAFC]">
      <Navbar />

      {/* 1. INTERACTIVE SPOTLIGHT HERO WITH LIVE BUILD SIMULATOR */}
      <SpotlightHero>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-7">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/10">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                <span className="font-mono-code text-xs text-[#10B981] tracking-wider uppercase">
                  Intelligent Craft. Digital Growth.
                </span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.08] text-[#F8FAFC]">
                Websites, Mobile Apps &amp;{' '}
                <span className="text-emerald-shimmer">AI Systems</span> Built for Modern Brands.
              </h1>

              <p className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
                <strong className="text-[#F8FAFC]">Renvea Labs</strong> turns your idea into a
                high-speed website, mobile app, and 24/7 AI system in days — custom-engineered to
                impress clients and close deals automatically.
              </p>

              <div className="flex flex-wrap gap-4 pt-1">
                <a
                  href="#estimate"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#10B981] text-[#0B0F14] font-semibold text-sm sm:text-base hover:bg-[#0ea572] hover:scale-[1.02] transition-all shadow-[0_0_25px_rgba(16,185,129,0.28)]"
                >
                  Get Instant Estimate <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#F8FAFC]/15 bg-[#111821] text-[#F8FAFC] font-medium text-sm sm:text-base hover:border-[#10B981]/50 transition-all"
                >
                  View Live Work
                </a>
              </div>

              <div className="flex flex-wrap gap-5 pt-2 text-xs text-slate-400 font-mono-code">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#10B981]" /> 7-Day Launch Sprints
                </span>
                <span className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[#10B981]" /> Zero Templates
                </span>
                <span className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#10B981]" /> Built-in AI
                </span>
              </div>
            </div>

            {/* Right Animated Client-to-Launch Showcase */}
            <div className="lg:col-span-6">
              <HeroBuildShowcase />
            </div>
          </div>
        </div>
      </SpotlightHero>

      {/* 2. INFINITE TECH MARQUEE STRIP */}
      <MarqueeRibbon />

      {/* 3. HOW WE DELIVER (CLIENT ASK -> LIVE LAUNCH PIPELINE) */}
      <section className="py-20 border-b border-[#F8FAFC]/10 bg-[#0D1218]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-mono-code text-xs uppercase tracking-widest text-[#10B981]">
              // From Idea to Live
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-2">
              How Your Brand Launches in 7 Days
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sprintSteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delay={idx * 110}>
                  <div className="rounded-2xl border border-[#F8FAFC]/10 bg-[#111821] p-7 h-full hover:border-[#10B981]/50 hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono-code text-xs px-3 py-1 rounded-md bg-[#10B981]/15 text-[#10B981] font-semibold">
                        {item.step}
                      </span>
                      <Icon className="w-5 h-5 text-[#10B981]" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#F8FAFC]">{item.title}</h3>
                    <p className="text-sm text-slate-400 mt-2.5 leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CAPABILITIES */}
      <section id="capabilities" className="py-20 lg:py-24 border-b border-[#F8FAFC]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-14">
            <p className="font-mono-code text-xs uppercase tracking-widest text-[#10B981]">
              // Capabilities
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-2">
              End-to-End Digital Engineering
            </h2>
            <p className="text-slate-400 mt-3 text-sm sm:text-base">
              Everything your business needs to launch, automate customer conversations, and accept
              payments online — under one studio.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capabilities.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 90}>
                  <div className="rounded-2xl border border-[#F8FAFC]/10 bg-[#111821] p-7 hover:border-[#10B981]/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-xl bg-[#0B0F14] border border-[#10B981]/30 flex items-center justify-center text-[#10B981]">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="font-mono-code text-xs text-slate-500">{item.code}</span>
                      </div>
                      <h3 className="font-heading text-xl font-bold text-[#F8FAFC]">{item.title}</h3>
                      <p className="text-sm text-slate-400 mt-2.5 leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-[#F8FAFC]/10">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-code text-[11px] px-2.5 py-1 rounded bg-[#0B0F14] border border-[#F8FAFC]/10 text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FEATURED LIVE WORK */}
      <section id="work" className="py-20 lg:py-24 border-b border-[#F8FAFC]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-widest text-[#10B981]">
                // Featured Deployment
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-2">
                Built to Perform in Production
              </h2>
            </div>
            <span className="font-mono-code text-xs text-slate-400">
              Verified Live Client Platform
            </span>
          </Reveal>

          <Reveal>
            <div className="rounded-2xl border border-[#10B981]/35 bg-[#111821] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-[#10B981]/60 transition-colors">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 font-mono-code text-xs text-[#10B981]">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" /> LIVE CLIENT CASE STUDY
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                  KAL-KI Spoken English Academy
                </h3>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                  Complete digital transformation for a 25+ year Spoken English institute — featuring a
                  dark luxury UI, a custom 24/7 Free AI English Coach, interactive level assessment,
                  Razorpay digital e-book store, and custom print visiting cards with scannable QR
                  codes.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {[
                    'Next.js App Router',
                    'Free AI Tutor Widget',
                    'Razorpay Live Checkout',
                    'Brand & Visiting Cards',
                  ].map((chip) => (
                    <span
                      key={chip}
                      className="font-mono-code text-xs px-3 py-1 rounded-md bg-[#0B0F14] border border-[#F8FAFC]/10 text-slate-300"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
                <div className="pt-4">
                  <a
                    href="https://www.spokenenglishkalki.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#10B981] hover:underline"
                  >
                    Visit spokenenglishkalki.in <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-[#F8FAFC]/10 bg-[#0B0F14] p-6 space-y-4">
                <p className="font-mono-code text-xs uppercase tracking-widest text-slate-500">
                  Client Feedback
                </p>
                <blockquote className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  &ldquo;Everyone is saying that your creation is extraordinary — you have done an
                  amazing job. You truly deserve the recognition.&rdquo;
                </blockquote>
                <div className="pt-3 border-t border-[#F8FAFC]/10">
                  <p className="font-heading font-semibold text-sm text-[#F8FAFC]">K. Sitaram</p>
                  <p className="text-xs text-[#10B981]">Founder, KAL-KI Spoken English</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. PRICING */}
      <section id="pricing" className="py-20 lg:py-24 border-b border-[#F8FAFC]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-14">
            <p className="font-mono-code text-xs uppercase tracking-widest text-[#10B981]">
              // Transparent Packages
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-2">
              Clear Pricing. High ROI.
            </h2>
            <p className="text-slate-400 mt-3 text-sm sm:text-base">
              Pick a launch tier that fits your current stage. Optional Annual Maintenance (AMC)
              starts at <span className="text-[#F8FAFC] font-mono-code">₹3,999/year</span>.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {pricingTiers.map((tier, idx) => (
              <Reveal key={tier.name} delay={idx * 80}>
                <div
                  className={`rounded-2xl p-7 flex flex-col justify-between border h-full transition-all duration-300 hover:-translate-y-1 ${
                    tier.featured
                      ? 'border-[#10B981] bg-[#111821] shadow-[0_0_40px_rgba(16,185,129,0.14)]'
                      : 'border-[#F8FAFC]/10 bg-[#111821]/75 hover:border-[#10B981]/40'
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono-code text-[11px] uppercase tracking-wider px-2.5 py-1 rounded ${
                        tier.featured
                          ? 'bg-[#10B981] text-[#0B0F14] font-semibold'
                          : 'bg-[#0B0F14] text-slate-400 border border-[#F8FAFC]/10'
                      }`}
                    >
                      {tier.tag}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-[#F8FAFC] mt-4">
                      {tier.name}
                    </h3>
                    <div className="font-heading text-3xl font-bold text-[#10B981] mt-2">
                      {tier.price}
                    </div>

                    <ul className="mt-6 space-y-3 text-sm text-slate-300">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#10B981] mt-0.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#estimate"
                    className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                      tier.featured
                        ? 'bg-[#10B981] text-[#0B0F14] hover:bg-[#0ea572]'
                        : 'border border-[#F8FAFC]/15 bg-[#0B0F14] text-[#F8FAFC] hover:border-[#10B981]/50'
                    }`}
                  >
                    Configure Plan <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE ESTIMATOR */}
      <section id="estimate" className="py-20 lg:py-24 border-b border-[#F8FAFC]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-2xl mb-10">
            <p className="font-mono-code text-xs uppercase tracking-widest text-[#10B981]">
              // Project Estimator
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-2">
              Build Your Custom Launch Plan
            </h2>
            <p className="text-slate-400 mt-3 text-sm sm:text-base">
              Select what you need below and send your brief directly to our team.
            </p>
          </Reveal>

          <Reveal>
            <QuoteEstimator />
          </Reveal>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="py-12 bg-[#0B0F14]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <RenveaLogo />
            <p className="text-xs text-slate-400 mt-3">
              Intelligent Craft. Digital Growth. — IT, AI &amp; Digital Branding Studio.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 text-xs font-mono-code">
            <a
              href="mailto:renvealabs@gmail.com"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-[#10B981]"
            >
              <Mail className="w-4 h-4 text-[#10B981]" /> renvealabs@gmail.com
            </a>
            <a
              href="https://wa.me/918639821063?text=Hello%20Renvea%20Labs%2C%20I%20would%20like%20to%20start%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-[#10B981]"
            >
              <MessageSquare className="w-4 h-4 text-[#10B981]" /> WhatsApp Studio
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-8 pt-6 border-t border-[#F8FAFC]/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-slate-500">
          <span>© 2027 Renvea Labs. All rights reserved.</span>
          <span className="font-mono-code">renvea.in</span>
        </div>
      </footer>
    </div>
  );
}