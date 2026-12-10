import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates numeric stat strings like "33+", "1500+", "50+", "4+" smoothly on scroll using GSAP.
 */
export function useGsapCounter(rawValue) {
  const ref = useRef(null);
  const match = String(rawValue).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';
  const [display, setDisplay] = useState(rawValue);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(rawValue);
      return;
    }

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: target,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          setDisplay(`${Math.round(obj.val)}${suffix}`);
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [rawValue, target, suffix]);

  return { ref, display };
}

