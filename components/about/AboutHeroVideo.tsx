"use client";

import { useEffect, useState } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const VIDEO_SRC = "/video/original-03cc575d1507537029d472b9e05c19bb.mp4";

export default function AboutHeroVideo() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED_MOTION_QUERY);
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden"
        data-testid="about-static-fallback"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A0A] via-[#0D0A0A]/70 to-[#0D0A0A]/50 -z-10 backdrop-blur-[2px]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden"
      data-testid="about-hero-video"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        role="presentation"
        src={VIDEO_SRC}
        tabIndex={-1}
        className="absolute inset-0 w-full h-full object-cover -z-20"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A0A] via-[#0D0A0A]/70 to-[#0D0A0A]/50 -z-10 backdrop-blur-[2px]" />
    </div>
  );
}