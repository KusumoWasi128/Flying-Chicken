import React, { useEffect, useState } from 'react';
import { Maximize2 } from 'lucide-react';

export const LandscapeGuard: React.FC = () => {
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    const check = () => {
      const portrait = window.innerHeight > window.innerWidth && window.innerWidth < 1024;
      setIsPortrait(portrait);
    };
    check();
    window.addEventListener('resize', check);
    window.addEventListener('orientationchange', check);
    return () => {
      window.removeEventListener('resize', check);
      window.removeEventListener('orientationchange', check);
    };
  }, []);

  const tryLockLandscape = async () => {
    try {
      const el = document.documentElement;
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      }
      const orient = screen.orientation as unknown as { lock?: (mode: string) => Promise<void> };
      if (orient?.lock) {
        await orient.lock('landscape');
      }
    } catch {
      // Orientation lock not supported or requires installed PWA; ignore gracefully
    }
  };

  if (!isPortrait) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-sky-950/95 px-8 text-center text-white"
      role="alert"
      aria-live="assertive"
    >
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-amber-400 bg-sky-900 shadow-xl">
        <svg
          viewBox="0 0 64 64"
          className="h-14 w-14 text-amber-300 animate-rotate-phone"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
        >
          <rect x="18" y="8" width="28" height="48" rx="5" />
          <line x1="28" y1="49" x2="36" y2="49" strokeLinecap="round" />
        </svg>
      </div>

      <h2 className="font-display text-2xl font-black text-amber-300 text-balance">
        Putar perangkat Anda ke mode landscape untuk bermain
      </h2>
      <p className="mt-2 max-w-sm text-sm text-sky-100">
        Flying Chicken dirancang untuk layar horizontal agar ketapel dan benteng musuh terlihat penuh.
      </p>

      <button
        type="button"
        onClick={tryLockLandscape}
        className="mt-6 flex min-h-12 items-center gap-2 rounded-xl border-2 border-slate-900 bg-amber-400 px-5 py-3 font-bold text-slate-950 shadow-lg active:scale-95"
      >
        <Maximize2 className="h-5 w-5" />
        <span>Layar Penuh Landscape</span>
      </button>
    </div>
  );
};
