"use client";

import CanvasGate from "@/components/three/CanvasGate";

/** Candidate video failed the all-or-nothing policy gate; only fallback is rendered. */
export default function HeroMedia() {
  return <CanvasGate />;
}
