import { NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are the official AI Studio Assistant for Renvea Labs (renvea.in), a premium yet affordable IT, AI & Digital Branding Studio in India.
Tagline: "Intelligent Craft. Digital Growth."
Tech Highlight: Every project is custom-engineered with Next.js 16, React, Edge CDN, 100% mobile responsiveness, and Gemini AI — zero slow WordPress templates.
Services & Honest Indian Pricing:
- Starter Website (5 Pages): ₹4,999 (+ ₹2,000 for 1-year domain & SSL; free cloud deployment & hosting)
- Web + Mobile App Starter: ₹9,999 (Modern Website + Android App / Installable PWA + 24/7 Starter AI Assistant; domain ₹2,000 & Play Store fees at actuals)
- E-Commerce & Dynamic DB Website: ₹19,999+ (Full database, Admin Dashboard, Razorpay/UPI live checkout, customer logins & structured DB setup)
- AI Automation & Custom App Suite: ₹34,999+ (Android & iOS Mobile Apps, custom 24/7 Telugu & English AI Agents, scalable cloud APIs & brand kit)
- Modular Add-ons: 1-Yr Domain ₹2,000 | 24/7 AI Bot ₹3,999 | Play Store Setup ₹2,500 | Razorpay/UPI ₹3,500 | Branding Pack ₹2,499
- Optional Annual Maintenance (AMC): ₹2,499/year
Live Case Study: spokenenglishkalki.in (KAL-KI Spoken English Academy — luxury UI, 24/7 AI Coach, Razorpay).
Delivery: 7-day launch sprints for standard websites.
Contact: Email renvealabs@gmail.com or WhatsApp +91 86398 21063.
Rules: Reply naturally, warmly, and concisely in 2-4 sentences. Match the user's exact language (English, Telugu, or Romanized Telugu/Tenglish). Use earlier conversation messages so users never repeat themselves. Highlight our ultra-fast Next.js speed, responsive modern design, and AI capabilities.`;
const MODELS = ['gemini-3.5-flash-lite', 'gemini-3.8-flash'];
const MAX_HISTORY_MESSAGES = 10;

interface IncomingHistoryItem {
  role?: string;
  text?: string;
}

interface GeminiContent {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}

interface GeminiPart {
  text?: string;
  thought?: boolean;
}

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: GeminiPart[];
    };
  }>;
  error?: {
    message?: string;
    code?: number;
    status?: string;
  };
}

function getSmartFallback(text: string): string {
  const q = text.toLowerCase();

  if (
    q.includes('price') ||
    q.includes('cost') ||
    q.includes('budget') ||
    q.includes('rate') ||
    q.includes('entha')
  ) {
    return 'Renvea Labs packages start at ₹9,999 for a Starter Brand Website, ₹19,999 for Growth AI Pro (with 24/7 AI Chatbot), ₹34,999+ for Web + Razorpay + PWA, and ₹55,000+ for Android & iOS Mobile Apps. Use the Quote Estimator below or email renvealabs@gmail.com.';
  }

  if (
    q.includes('app') ||
    q.includes('android') ||
    q.includes('ios') ||
    q.includes('mobile')
  ) {
    return 'We engineer custom Android & iOS mobile apps and installable PWAs backed by cloud APIs, Razorpay checkout, and AI features — starting at ₹55,000+. Ping us on WhatsApp (+91 86398 21063) to discuss your app.';
  }

  if (
    q.includes('ai') ||
    q.includes('bot') ||
    q.includes('chatbot') ||
    q.includes('automation')
  ) {
    return 'We build 24/7 AI Chatbots trained on your business services, pricing, and FAQs to answer customers and capture WhatsApp leads automatically — included in our ₹19,999 Growth AI Pro package.';
  }

  if (
    q.includes('time') ||
    q.includes('days') ||
    q.includes('fast') ||
    q.includes('launch') ||
    q.includes('eppudu')
  ) {
    return 'Standard business websites and AI-enabled landing pages go live in a 7-day sprint (Day 1 brief, Days 2–5 custom build, Days 6–7 SSL, SEO & launch). Reach out at renvealabs@gmail.com to lock your slot.';
  }

  return 'Renvea Labs builds custom high-speed websites (from ₹9,999), 24/7 AI chatbots, Android & iOS mobile apps, and digital branding systems in 7-day launch sprints. Share your requirement in the Quote Estimator below or email renvealabs@gmail.com to get started.';
}

function buildGeminiContents(
  rawHistory: unknown,
  currentMessage: string
): GeminiContent[] {
  const contents: GeminiContent[] = [];

  if (Array.isArray(rawHistory)) {
    const recent = rawHistory.slice(-MAX_HISTORY_MESSAGES) as IncomingHistoryItem[];

    for (const item of recent) {
      const text = typeof item?.text === 'string' ? item.text.trim() : '';
      if (!text) continue;

      const role: 'user' | 'model' | null =
        item?.role === 'user'
          ? 'user'
          : item?.role === 'assistant' || item?.role === 'model'
            ? 'model'
            : null;

      if (!role) continue;

      // Gemini requires the first turn in contents to be from the user
      if (contents.length === 0 && role === 'model') continue;

      const prev = contents[contents.length - 1];
      if (prev && prev.role === role) {
        prev.parts[0].text += `\n${text}`;
      } else {
        contents.push({ role, parts: [{ text }] });
      }
    }
  }

  // Append the latest user message
  const last = contents[contents.length - 1];
  if (last && last.role === 'user') {
    last.parts[0].text += `\n${currentMessage}`;
  } else {
    contents.push({ role: 'user', parts: [{ text: currentMessage }] });
  }

  return contents;
}

async function generateWithGemini(apiKey: string, contents: GeminiContent[]) {
  for (const model of MODELS) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: SYSTEM_PROMPT }],
            },
            contents,
            generationConfig: {
              temperature: 0.6,
              maxOutputTokens: 1024,
            },
          }),
          cache: 'no-store',
        }
      );

      const data: GeminiResponse = await res.json().catch(() => ({}));
      if (!res.ok) continue;

      const parts = data?.candidates?.[0]?.content?.parts ?? [];
      const reply = parts
        .filter((p) => !p.thought && typeof p.text === 'string')
        .map((p) => p.text ?? '')
        .join('')
        .trim();

      if (reply) {
        return { ok: true as const, model, reply };
      }
    } catch {
      // Try next fallback model
    }
  }

  return { ok: false as const, model: null, reply: null };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!message) {
      return NextResponse.json({
        reply: 'Please type a question about our websites, apps, or AI pricing.',
        source: 'validation',
      });
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim() || '';
    if (!apiKey) {
      return NextResponse.json({
        reply: getSmartFallback(message),
        source: 'fallback',
      });
    }

    const contents = buildGeminiContents(body?.history, message);
    const result = await generateWithGemini(apiKey, contents);

    if (result.ok) {
      return NextResponse.json({
        reply: result.reply,
        source: result.model,
      });
    }

    return NextResponse.json({
      reply: getSmartFallback(message),
      source: 'fallback',
    });
  } catch {
    return NextResponse.json({
      reply:
        'You can reach Renvea Labs directly at renvealabs@gmail.com or WhatsApp +91 86398 21063 for a quick project quote.',
      source: 'error',
    });
  }
}