"use client";

import { useEffect, useState } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export default function StoryVideo() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED_MOTION_QUERY);
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  return (
    <div className="story-video relative aspect-video w-full overflow-hidden rounded-2xl border border-line bg-background shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)] md:aspect-auto md:h-full">
      {reducedMotion ? (
        <div data-testid="story-static-fallback" className="flex h-full w-full items-center justify-center bg-background" aria-hidden="true">
          <div className="flex flex-col items-center gap-3 px-6 text-center">
            <span aria-hidden="true" className="block h-px w-14 bg-accent" />
            <p className="text-[10px] uppercase tracking-[0.24em] text-muted">The pour · a framed still</p>
            <span aria-hidden="true" className="block h-px w-14 bg-accent" />
          </div>
        </div>
      ) : (
        <video autoPlay loop muted playsInline preload="metadata" src="/video/coffee-pour.mp4" tabIndex={-1} aria-hidden="true" data-testid="story-video" className="absolute inset-0 h-full w-full object-cover" />
      )}
      {!reducedMotion && <div className="product-card-shade absolute inset-0 opacity-60" aria-hidden="true" />}
    </div>
  );
}