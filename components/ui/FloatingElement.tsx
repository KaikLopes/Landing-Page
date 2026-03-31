"use client";

import { ReactNode, useRef, useEffect } from "react";
import gsap from "gsap";

interface FloatingElementProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  yOffset?: number;
}

export function FloatingElement({
  children,
  className = "",
  duration = 6,
  delay = 0,
  yOffset = 10,
}: FloatingElementProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.to(el, {
      y: -yOffset,
      duration,
      delay,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  }, [duration, delay, yOffset]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
