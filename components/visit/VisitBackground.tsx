"use client";

import { useEffect, useState } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const VIDEO_SRC = "/videos/AINMATE_THIS_202607261650.mp4";

export default function VisitBackground() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED_MOTION_QUERY);
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  const scrim = (
    <>
      <div className="absolute inset-0 -z-10 bg-radial from-transparent via-[#0D0A0A]/60 to-[#0D0A0A]/90" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0D0A0A]/40 via-transparent to-[#0D0A0A] backdrop-blur-[2px]" />
    </>
  );

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden"
        data-testid="visit-static-fallback"
      >
        <div className="absolute inset-0 bg-[#0D0A0A]" />
        {scrim}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden"
      data-testid="visit-bg-video"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        role="presentation"
        tabIndex={-1}
        src={VIDEO_SRC}
        data-testid="visit-bg-video-element"
        className="absolute inset-0 w-full h-full object-cover object-center -z-20"
      />
      {scrim}
    </div>
  );
}