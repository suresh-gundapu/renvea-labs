'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Bot, RotateCcw, Send, Terminal, X } from 'lucide-react';

interface ChatMessage {
  role: 'assistant' | 'user';
  text: string;
}

const INITIAL_MESSAGE: ChatMessage = {
  role: 'assistant',
  text: 'Welcome to Renvea Labs. Ask me about custom websites, mobile apps, 24/7 AI chatbots, or launch pricing.',
};

const quickPrompts = [
  'Website pricing?',
  '7-day launch process?',
  'AI Chatbot for my business',
  'Android & iOS App cost',
];

export default function RenveaAIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const resetChat = () => {
    if (loading) return;
    setMessages([INITIAL_MESSAGE]);
    setInput('');
  };

  const sendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    // Capture last 10 prior turns before adding the new user message
    const historyToSend = messages.slice(-10);

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    setLoading(true);

    try {
      const res = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: historyToSend,
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text:
            data?.reply ||
            'Please reach us at renvealabs@gmail.com for instant assistance.',
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Connection hiccup. You can email renvealabs@gmail.com or tap WhatsApp below.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Chat Drawer */}
      {open && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[370px] rounded-2xl border border-[#10B981]/35 bg-[#111821] shadow-[0_24px_70px_rgba(0,0,0,0.75)] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#0B0F14] border-b border-[#F8FAFC]/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#10B981]/15 border border-[#10B981]/40 flex items-center justify-center text-[#10B981]">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-[#F8FAFC] leading-none">
                  Renvea AI Assistant
                </p>
                <p className="font-mono-code text-[10px] text-[#10B981] mt-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                  ONLINE 24/7
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={resetChat}
                  title="New chat"
                  aria-label="Reset conversation"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-[#10B981] hover:bg-[#111821] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Assistant"
                className="p-1.5 rounded-lg text-slate-400 hover:text-[#F8FAFC] hover:bg-[#111821] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="p-4 h-72 overflow-y-auto space-y-3 bg-[#0B0F14]/60"
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-[#10B981] text-[#0B0F14] font-medium'
                      : 'bg-[#111821] border border-[#F8FAFC]/10 text-slate-200'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-xl px-3.5 py-2.5 bg-[#111821] border border-[#F8FAFC]/10 font-mono-code text-xs text-[#10B981]">
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-3 py-2 bg-[#0B0F14] border-t border-[#F8FAFC]/10 flex flex-wrap gap-1.5">
            {quickPrompts.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendMessage(chip)}
                className="font-mono-code text-[10px] px-2.5 py-1 rounded-md border border-[#F8FAFC]/10 bg-[#111821] text-slate-300 hover:border-[#10B981]/60 hover:text-[#10B981] transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 bg-[#0B0F14] border-t border-[#F8FAFC]/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about websites, apps, AI..."
              className="flex-1 bg-[#111821] border border-[#F8FAFC]/15 rounded-lg px-3 py-2 text-xs text-[#F8FAFC] placeholder-slate-500 focus:outline-none focus:border-[#10B981]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send Message"
              className="p-2 rounded-lg bg-[#10B981] text-[#0B0F14] hover:bg-[#0ea572] disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Direct WhatsApp Escalation Strip */}
          <a
            href="https://wa.me/918639821063?text=Hello%20Renvea%20Labs%2C%20I%20would%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-[#10B981]/10 border-t border-[#10B981]/25 flex items-center justify-between font-mono-code text-[10px] text-[#10B981] hover:bg-[#10B981]/15 transition-colors"
          >
            <span>Need a custom call? Chat on WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Floating Emerald Obsidian Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open Free AI Assistant"
        className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full border border-[#10B981]/50 bg-[#0B0F14]/95 backdrop-blur-xl text-[#F8FAFC] shadow-[0_0_30px_rgba(16,185,129,0.28)] hover:border-[#10B981] hover:scale-105 transition-all cursor-pointer"
      >
        <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
        <Terminal className="w-4 h-4 text-[#10B981]" />
        <span className="font-mono-code text-xs font-semibold tracking-wider">
          Free AI
        </span>
      </button>
    </div>
  );
}