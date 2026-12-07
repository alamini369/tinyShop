"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

/**
 * The arrow's clipping window. CSS alone cannot tell when the pointer
 * leaves a button, so this watches the surrounding `.btn` and adds
 * `.is-leaving` once per leave — that class plays the backward arrow
 * loop (`arrow-loop-back`) in globals.css.
 */
export function ArrowWindow({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const win = ref.current;
    if (!win) return;
    const btn = win.closest<HTMLElement>(".btn");
    if (!btn) return;

    const onLeave = () => setLeaving(true);
    const onEnter = () => setLeaving(false);
    const onEnd = (e: AnimationEvent) => {
      if (e.animationName === "arrow-loop-back") setLeaving(false);
    };

    btn.addEventListener("mouseleave", onLeave);
    btn.addEventListener("mouseenter", onEnter);
    win.addEventListener("animationend", onEnd);
    return () => {
      btn.removeEventListener("mouseleave", onLeave);
      btn.removeEventListener("mouseenter", onEnter);
      win.removeEventListener("animationend", onEnd);
    };
  }, []);

  return (
    <span
      ref={ref}
      className={leaving ? "arrow-window is-leaving" : "arrow-window"}
    >
      {children}
    </span>
  );
}
