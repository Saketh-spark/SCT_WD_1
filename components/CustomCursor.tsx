"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -100, y: -100 });
  const ringPosRef = useRef({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const checkTouch = () => {
      if (typeof window !== "undefined") {
        return (
          "ontouchstart" in window ||
          navigator.maxTouchPoints > 0
        );
      }
      return false;
    };

    if (checkTouch()) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        // check data-cursor="pointer" on current or parent
        const hasPointer = target.closest('[data-cursor="pointer"]');
        setIsHovered(!!hasPointer);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    let animationFrameId: number;

    const tick = () => {
      if (dotRef.current && ringRef.current) {
        const dot = dotRef.current;
        const ring = ringRef.current;

        // Position dot instantly
        dot.style.transform = `translate3d(${mouseRef.current.x - 4}px, ${mouseRef.current.y - 4}px, 0) scale(${isHovered ? 2.5 : 1})`;

        // Smooth follow for ring (lerp animation)
        ringPosRef.current.x += (mouseRef.current.x - ringPosRef.current.x) * 0.15;
        ringPosRef.current.y += (mouseRef.current.y - ringPosRef.current.y) * 0.15;
        ring.style.transform = `translate3d(${ringPosRef.current.x - 16}px, ${ringPosRef.current.y - 16}px, 0) scale(${isHovered ? 0.5 : 1})`;
      }
      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isHovered, isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-accent rounded-full pointer-events-none z-[9999] transition-transform duration-100 ease-out"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border-2 border-accent/40 rounded-full pointer-events-none z-[9998] transition-transform duration-75 ease-out"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
