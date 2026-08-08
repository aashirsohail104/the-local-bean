"use client";

import dynamic from "next/dynamic";
import { Component, type ErrorInfo, type ReactNode, useEffect, useState } from "react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function StaticBean() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-surface" data-testid="hero-static-fallback" role="img" aria-label="Sculptural roasted coffee bean">
      <div className="static-bean" />
    </div>
  );
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) {
    // The static bean remains visible; renderer failure is intentionally non-fatal.
    void error;
    void info;
  }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function CanvasGate() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const fine = window.matchMedia?.("(pointer: fine)").matches ?? false;
    if (reduced || !fine) return;
    const enable = () => {
      const canvas = document.createElement("canvas");
      const webgl = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
      if (webgl) setEnabled(true);
    };
    window.addEventListener("pointermove", enable, { once: true, passive: true });
    return () => window.removeEventListener("pointermove", enable);
  }, []);
  return <div className="relative h-full w-full"><StaticBean />{enabled ? <SceneErrorBoundary><HeroScene /></SceneErrorBoundary> : null}</div>;
}
