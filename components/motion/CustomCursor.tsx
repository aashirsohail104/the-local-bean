"use client";

import { useEffect, useRef, useState } from "react";

const interactiveSelector = "a, button, label:has(input)";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLSpanElement>(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    if (cursorRef.current) cursorRef.current.dataset.cursorEnabled = String(fine);
    const move = (event: PointerEvent) => {
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };
    const setFromTarget = (event: Event) => {
      const mousePointer = event.type === "pointerover" && (event as PointerEvent).pointerType === "mouse";
      if (mousePointer) setIsEnabled(true);
      if (fine || event.type === "focusin" || mousePointer) setIsInteractive(Boolean((event.target as Element | null)?.closest(interactiveSelector)));
    };
    const clearFromTarget = (event: Event) => {
      const related = (event as PointerEvent | FocusEvent).relatedTarget as Element | null;
      if (!related?.closest(interactiveSelector)) setIsInteractive(false);
    };
    if (fine) window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", setFromTarget, true);
    window.addEventListener("pointerout", clearFromTarget, true);
    window.addEventListener("focusin", setFromTarget, true);
    window.addEventListener("focusout", clearFromTarget, true);
    document.documentElement.dataset.cursorReady = "true";
    return () => {
      if (fine) window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", setFromTarget, true);
      window.removeEventListener("pointerout", clearFromTarget, true);
      window.removeEventListener("focusin", setFromTarget, true);
      window.removeEventListener("focusout", clearFromTarget, true);
      delete document.documentElement.dataset.cursorReady;
    };
  }, []);

  return <span ref={cursorRef} data-testid="cursor-indicator" data-cursor-enabled={isEnabled} data-cursor-label="Explore" className={`cursor-indicator${isInteractive ? " cursor-indicator--hover" : ""}`} aria-hidden="true" />;
}
