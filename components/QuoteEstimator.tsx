'use client';

import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

interface BaseOption {
  id: string;
  label: string;
  desc: string;
  price: number;
}

interface AddonModule {
  id: string;
  label: string;
  tag: string;
  price: number;
}

const baseOptions: BaseOption[] = [
  {
    id: 'starter-web',
    label: '5-Page Starter Website',
    desc: 'Next.js ultra-fast responsive site + Free cloud hosting',
    price: 4999,
  },
  {
    id: 'web-mobile',
    label: 'Website + Mobile App Starter',
    desc: 'Responsive website + Android App / Installable PWA',
    price: 9999,
  },
  {
    id: 'ecommerce-db',
    label: 'E-Commerce / Dynamic DB Site',
    desc: 'Database + Admin Dashboard + Product/Booking modules',
    price: 19999,
  },
  {
    id: 'custom-ai-app',
    label: 'Custom Android & iOS + AI Suite',
    desc: 'Full cross-platform app + custom backend APIs',
    price: 34999,
  },
];

const addonModules: AddonModule[] = [
  {
    id: 'domain',
    label: '1-Year Custom Domain (.in / .com) + SSL Setup',
    tag: 'RECOMMENDED',
    price: 2000,
  },
  {
    id: 'ai-bot',
    label: '24/7 Custom AI Chat Assistant (Telugu & English)',
    tag: 'AI MODULE',
    price: 3999,
  },
  {
    id: 'playstore',
    label: 'Google Play Store Developer & Publishing Setup',
    tag: 'APP LAUNCH',
    price: 2500,
  },
  {
    id: 'payments',
    label: 'Razorpay / UPI Live Payment Gateway Integration',
    tag: 'PAYMENTS',
    price: 3500,
  },
  {
    id: 'db-admin',
    label: 'Extra Cloud Database + Custom Admin Reports',
    tag: 'BACKEND',
    price: 5000,
  },
  {
    id: 'branding',
    label: 'Logo, Visiting Card & Launch WhatsApp Posters',
    tag: 'BRANDING',
    price: 2499,
  },
];

export default function QuoteEstimator() {
  const [selectedBase, setSelectedBase] = useState<string>('starter-web');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['domain']);
  const [businessName, setBusinessName] = useState('');

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const baseObj = baseOptions.find((b) => b.id === selectedBase) ?? baseOptions[0];
  const activeAddons = addonModules.filter((a) => selectedAddons.includes(a.id));
  const total = baseObj.price + activeAddons.reduce((sum, a) => sum + a.price, 0);

  const whatsappSummary = encodeURIComponent(
    `Hello Renvea Labs! I configured a project estimate on renvea.in:\n` +
      `• Business: ${businessName.trim() || 'Not specified'}\n` +
      `• Base Package: ${baseObj.label} (₹${baseObj.price.toLocaleString('en-IN')})\n` +
      `• Selected Modules: ${
        activeAddons.length > 0
          ? activeAddons.map((a) => `${a.label} (₹${a.price.toLocaleString('en-IN')})`).join(', ')
          : 'None'
      }\n` +
      `• Estimated Total: ₹${total.toLocaleString('en-IN')}\n` +
      `Please share next steps to get started.`
  );

  return (
    <section id="estimate" className="py-20 lg:py-28 border-b border-[#F8FAFC]/10 bg-[#0E141B]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="font-mono-code text-xs tracking-[0.22em] uppercase text-[#10B981] mb-3">
            // PROJECT ESTIMATOR
          </p>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-[#F8FAFC]">
            Build Your Custom Package
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            Select your base build and toggle only the modules you need. Instant transparent pricing
            with zero hidden charges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Base + Add-on Modules */}
          <div className="lg:col-span-8 space-y-8">
            {/* Step 1: Base Package */}
            <div>
              <p className="font-mono-code text-xs text-slate-300 uppercase tracking-wider mb-3">
                01. Choose Base Architecture
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {baseOptions.map((opt) => {
                  const active = selectedBase === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedBase(opt.id)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? 'border-[#10B981] bg-[#10B981]/10 shadow-[0_0_24px_rgba(16,185,129,0.12)]'
                          : 'border-[#F8FAFC]/10 bg-[#111821] hover:border-[#F8FAFC]/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-heading text-sm sm:text-base font-bold text-[#F8FAFC]">
                          {opt.label}
                        </span>
                        <span className="font-mono-code text-xs font-bold text-[#10B981]">
                          ₹{opt.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1.5">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Optional Modules */}
            <div>
              <p className="font-mono-code text-xs text-slate-300 uppercase tracking-wider mb-3">
                02. Add Modules (AI, Domain, Payments, DB)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {addonModules.map((mod) => {
                  const checked = selectedAddons.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleAddon(mod.id)}
                      className={`text-left p-4 rounded-xl border flex items-start gap-3 transition-all cursor-pointer ${
                        checked
                          ? 'border-[#10B981] bg-[#10B981]/10'
                          : 'border-[#F8FAFC]/10 bg-[#111821] hover:border-[#F8FAFC]/25'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 border ${
                          checked
                            ? 'bg-[#10B981] border-[#10B981] text-[#0B0F14]'
                            : 'border-[#F8FAFC]/25 bg-[#0B0F14]'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                      <div className="flex-1">
                        <span className="font-mono-code text-[9px] tracking-widest text-[#10B981]">
                          {mod.tag}
                        </span>
                        <p className="text-xs sm:text-sm font-medium text-[#F8FAFC] mt-0.5">
                          {mod.label}
                        </p>
                        <p className="font-mono-code text-xs text-slate-400 mt-1">
                          + ₹{mod.price.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Summary Card */}
          <div className="lg:col-span-4 rounded-2xl border border-[#10B981]/40 bg-[#111821] p-6 sticky top-24 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
            <p className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#10B981]">
              ESTIMATED INVESTMENT
            </p>
            <p className="font-heading text-4xl sm:text-5xl font-bold text-[#F8FAFC] mt-2">
              ₹{total.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Includes Next.js high-speed build & Free starter cloud hosting
            </p>

            <div className="mt-5 pt-5 border-t border-[#F8FAFC]/10 space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-200">
                <span>{baseObj.label}</span>
                <span className="font-mono-code">₹{baseObj.price.toLocaleString('en-IN')}</span>
              </div>
              {activeAddons.map((a) => (
                <div key={a.id} className="flex justify-between text-slate-400 gap-3">
                  <span>+ {a.label}</span>
                  <span className="font-mono-code shrink-0">
                    ₹{a.price.toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5">
              <label className="block font-mono-code text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">
                Your Business / Brand Name (Optional)
              </label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Sri Sai Dental Clinic"
                className="w-full rounded-lg border border-[#F8FAFC]/15 bg-[#0B0F14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-slate-500 focus:outline-none focus:border-[#10B981]"
              />
            </div>

            <a
              href={`https://wa.me/918639821063?text=${whatsappSummary}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 py-3.5 px-4 rounded-lg bg-[#10B981] text-[#0B0F14] font-semibold text-sm hover:bg-[#0ea572] transition-all shadow-[0_0_28px_rgba(16,185,129,0.3)]"
            >
              Send Estimate on WhatsApp <ArrowUpRight className="w-4 h-4" />
            </a>

            <p className="text-[11px] text-slate-500 text-center mt-3">
              Or email <span className="text-slate-300">renvealabs@gmail.com</span> • 7-Day Launch Sprint
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}