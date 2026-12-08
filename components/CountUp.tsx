"use client";

import { useEffect, useState } from "react";

type Props = {
  /** Number to count up to. */
  to: number;
  /** Text shown after the number, e.g. " h". */
  suffix?: string;
  /** Animation length in ms. */
  duration?: number;
};

const format = (n: number) => n.toLocaleString("en-US");
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function CountUp({ to, suffix = "", duration = 1600 }: Props) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    // Skip the animation for users who prefer reduced motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(easeOutCubic(progress) * to));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to, duration]);

  return (
    <>
      {/* Screen readers get the final value once, not every frame. */}
      <span className="sr-only">{format(to) + suffix}</span>
      <span aria-hidden="true" className="count-up">
        {format(value) + suffix}
      </span>
    </>
  );
}
