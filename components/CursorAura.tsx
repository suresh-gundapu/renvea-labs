'use client';

import { useEffect, useState } from 'react';

export default function CursorAura() {
  const [pos, setPos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden md:block transition-opacity duration-500"
      style={{
        background: `radial-gradient(480px circle at ${pos.x}px ${pos.y}px, rgba(16, 185, 129, 0.085), transparent 60%)`,
      }}
    />
  );
}