'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Mail, MessageSquare } from 'lucide-react';

const projectTypes = [
  { id: 'starter', label: 'Starter Brand Website', base: 9999, desc: '5-page luxury site, SEO & WhatsApp' },
  { id: 'ai-web', label: 'AI-Powered Growth Site', base: 19999, desc: 'Web + 24/7 AI Assistant & Booking' },
  { id: 'pwa', label: 'Web + Payments + PWA', base: 34999, desc: 'Razorpay, Admin & Installable App' },
  { id: 'mobile-app', label: 'Android & iOS Mobile App', base: 55000, desc: 'Custom APIs, Play Store & AI' },
];

const addOns = [
  { id: 'ai', label: '24/7 Custom AI Chatbot', price: 6000 },
  { id: 'payments', label: 'Razorpay Payment Gateway', price: 5000 },
  { id: 'branding', label: 'Logo, Visiting Card & Launch Posters', price: 4000 },
  { id: 'amc', label: '1-Year Priority Support & Updates (AMC)', price: 3999 },
];

const timelines = ['7 Days (Sprint)', '2–3 Weeks', '1 Month+'];

export default function QuoteEstimator() {
  const [selectedType, setSelectedType] = useState(projectTypes[1]);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['branding']);
  const [timeline, setTimeline] = useState(timelines[0]);
  const [businessName, setBusinessName] = useState('');

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addOnTotal = addOns
    .filter((a) => selectedAddOns.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);

  const totalEstimate = selectedType.base + addOnTotal;

  const selectedAddOnLabels = addOns
    .filter((a) => selectedAddOns.includes(a.id))
    .map((a) => a.label)
    .join(', ');

  const briefText = `Hello Renvea Labs! I would like to discuss a project.%0A%0ABusiness: ${
    businessName.trim() || 'Not specified'
  }%0APackage: ${selectedType.label}%0AAdd-ons: ${
    selectedAddOnLabels || 'None'
  }%0ATimeline: ${timeline}%0AEstimated Budget: ₹${totalEstimate.toLocaleString('en-IN')}`;

  const whatsappUrl = `https://wa.me/918639821063?text=${briefText}`;
  const mailtoUrl = `mailto:renvealabs@gmail.com?subject=${encodeURIComponent(
    `Project Inquiry — ${selectedType.label}`
  )}&body=${briefText}`;

  return (
    <div className="rounded-2xl border border-[#F8FAFC]/10 bg-[#111821] p-6 sm:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Controls */}
        <div className="lg:col-span-8 space-y-8">
          {/* Step 1 */}
          <div>
            <p className="font-mono-code text-xs uppercase tracking-widest text-[#10B981] mb-3">
              01 / Select Core Build
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {projectTypes.map((type) => {
                const active = selectedType.id === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`text-left p-4 rounded-xl border transition-all ${
                      active
                        ? 'border-[#10B981] bg-[#10B981]/10'
                        : 'border-[#F8FAFC]/10 bg-[#0B0F14] hover:border-[#F8FAFC]/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading font-semibold text-sm text-[#F8FAFC]">
                        {type.label}
                      </span>
                      <span className="font-mono-code text-xs text-[#10B981]">
                        ₹{type.base.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1.5">{type.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 */}
          <div>
            <p className="font-mono-code text-xs uppercase tracking-widest text-[#10B981] mb-3">
              02 / Optional Upgrades
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {addOns.map((addon) => {
                const active = selectedAddOns.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddOn(addon.id)}
                    className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                      active
                        ? 'border-[#10B981] bg-[#10B981]/10'
                        : 'border-[#F8FAFC]/10 bg-[#0B0F14] hover:border-[#F8FAFC]/25'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F8FAFC]">
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center border ${
                          active
                            ? 'bg-[#10B981] border-[#10B981] text-[#0B0F14]'
                            : 'border-slate-600'
                        }`}
                      >
                        {active && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      {addon.label}
                    </span>
                    <span className="font-mono-code text-xs text-slate-400 ml-2">
                      +₹{addon.price.toLocaleString('en-IN')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-widest text-[#10B981] mb-2.5">
                03 / Target Timeline
              </p>
              <div className="flex flex-wrap gap-2">
                {timelines.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTimeline(t)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors ${
                      timeline === t
                        ? 'border-[#10B981] bg-[#10B981]/15 text-[#10B981]'
                        : 'border-[#F8FAFC]/10 bg-[#0B0F14] text-slate-300 hover:border-[#F8FAFC]/25'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="business-name"
                className="block font-mono-code text-xs uppercase tracking-widest text-[#10B981] mb-2.5"
              >
                04 / Business Name (Optional)
              </label>
              <input
                id="business-name"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g., Apex Dental Clinic"
                className="w-full px-4 py-2.5 rounded-lg bg-[#0B0F14] border border-[#F8FAFC]/15 text-sm text-[#F8FAFC] placeholder-slate-500 focus:outline-none focus:border-[#10B981]"
              />
            </div>
          </div>
        </div>

        {/* Right Live Estimate Summary */}
        <div className="lg:col-span-4 rounded-xl border border-[#10B981]/30 bg-[#0B0F14] p-6 flex flex-col justify-between">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-widest text-[#10B981]">
              Instant Estimate
            </p>
            <div className="mt-3 font-heading text-4xl font-bold text-[#F8FAFC]">
              ₹{totalEstimate.toLocaleString('en-IN')}
              <span className="text-sm font-normal text-slate-400"> approx.</span>
            </div>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Zero hidden hosting fees on starter setups. Exact quote finalized after a quick 10-minute discovery call.
            </p>

            <div className="mt-6 pt-5 border-t border-[#F8FAFC]/10 space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Core Build</span>
                <span className="font-medium text-[#F8FAFC]">{selectedType.label}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Timeline</span>
                <span className="font-mono-code text-[#10B981]">{timeline}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Selected Add-ons</span>
                <span className="font-mono-code text-[#F8FAFC]">{selectedAddOns.length}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#10B981] text-[#0B0F14] text-sm font-semibold hover:bg-[#0ea572] transition-colors"
            >
              <MessageSquare className="w-4 h-4" /> Send Brief on WhatsApp
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={mailtoUrl}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#F8FAFC]/15 bg-[#111821] text-[#F8FAFC] text-xs font-medium hover:border-[#10B981]/50 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#10B981]" /> Email: renvealabs@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}