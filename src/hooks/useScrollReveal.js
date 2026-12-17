import { useEffect, useRef, useState } from 'react';

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * IntersectionObserver reveal hook (`once: true`) with safe immediate fallback
 * when reduced motion is preferred or IntersectionObserver is unsupported.
 */
export function useRevealRef() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return true;
    return false;
  });

  useEffect(() => {
    if (isVisible) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible]);

  return { ref, isVisible };
}

/**
 * Animates an integer count from 0 -> target once `active` becomes true.
 */
export function useCountUp(target, active, durationMs = 700) {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? target : 0));

  useEffect(() => {
    if (!active) return undefined;
    if (prefersReducedMotion() || durationMs <= 0) {
      setCount(target);
      return undefined;
    }

    let rafId = 0;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(target * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, active, durationMs]);

  return count;
}
