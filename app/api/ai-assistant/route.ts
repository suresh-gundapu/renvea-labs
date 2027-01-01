import { NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are the official AI Studio Assistant for Renvea Labs (renvea.in), a premium IT, AI & Digital Branding Studio.
Tagline: "Intelligent Craft. Digital Growth."
Services & Pricing:
- Starter Brand Website: ₹9,999 (5-page luxury site, WhatsApp integration, SEO, 1 launch poster + visiting card)
- Growth AI Pro: ₹19,999 (Website + 24/7 Custom AI Assistant + booking flow)
- Web + Payments + PWA: ₹34,999+ (Razorpay live payments, admin dashboard, installable PWA)
- Custom Mobile App Suite (Android & iOS): ₹55,000+ (Native/cross-platform app, cloud APIs, Play Store launch)
- Annual Maintenance (AMC): ₹3,999/year
Live Case Study: spokenenglishkalki.in (KAL-KI Spoken English Academy — luxury UI, 24/7 AI Coach, Razorpay).
Delivery: 7-day launch sprints for standard websites.
Contact: Email renvealabs@gmail.com or WhatsApp +91 86398 21063.
Rules: Reply concisely in 2-4 crisp sentences. Match the user's language (English, Telugu, or Tenglish). Always end with a clear next step to use the Quote Estimator or message on WhatsApp.`;

function getSmartFallback(text: string): string {
  const q = text.toLowerCase();

  if (q.includes('price') || q.includes('cost') || q.includes('budget') || q.includes('rate') || q.includes('entha')) {
    return 'Renvea Labs packages start at ₹9,999 for a Starter Brand Website, ₹19,999 for Growth AI Pro (with 24/7 AI Chatbot), ₹34,999+ for Web + Razorpay + PWA, and ₹55,000+ for Android & iOS Mobile Apps. Use the Quote Estimator on this page or email renvealabs@gmail.com for an exact plan.';
  }

  if (q.includes('app') || q.includes('android') || q.includes('ios') || q.includes('mobile')) {
    return 'We engineer custom Android & iOS mobile apps as well as installable PWAs backed by cloud APIs, UPI/Razorpay checkout, and AI features — starting at ₹55,000+. Tap "Start a Project" or ping us on WhatsApp (+91 86398 21063) to discuss your app screens.';
  }

  if (q.includes('ai') || q.includes('bot') || q.includes('chatbot') || q.includes('automation')) {
    return 'Just like this assistant, we build 24/7 AI Chatbots trained on your business services, pricing, and FAQs to answer customers and capture WhatsApp leads automatically — included in our ₹19,999 Growth AI Pro package.';
  }

  if (q.includes('time') || q.includes('days') || q.includes('fast') || q.includes('launch') || q.includes('eppudu')) {
    return 'Standard business websites and AI-enabled landing pages go live in a 7-day sprint (Day 1 brief, Days 2–5 custom build, Days 6–7 SSL, SEO & launch). Reach out at renvealabs@gmail.com to lock your slot.';
  }

  if (q.includes('work') || q.includes('portfolio') || q.includes('demo') || q.includes('example')) {
    return 'Check out our live client deployment at spokenenglishkalki.in — featuring a custom luxury UI, 24/7 AI English Coach, Razorpay e-book store, and custom print branding. Scroll to the Work section or message us on WhatsApp for a custom walkthrough.';
  }

  return 'Renvea Labs builds custom high-speed websites (from ₹9,999), 24/7 AI chatbots, Android & iOS mobile apps, and digital branding systems in 7-day launch sprints. Share your requirement in the Quote Estimator below or email renvealabs@gmail.com to get started.';
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!message) {
      return NextResponse.json({ reply: 'Please type a question about our websites, apps, or AI pricing.' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ reply: getSmartFallback(message) });
    }

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: [{ role: 'user', parts: [{ text: message }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 220 },
        }),
      }
    );

    if (!res.ok) {
      return NextResponse.json({ reply: getSmartFallback(message) });
    }

    const data = await res.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      getSmartFallback(message);

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({
      reply:
        'You can reach Renvea Labs directly at renvealabs@gmail.com or WhatsApp +91 86398 21063 for a quick project quote.',
    });
  }
}