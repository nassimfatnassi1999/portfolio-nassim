import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

// Renders the real value (SSR, reduced motion), then counts up to it once on mount.
export function CountUp({ value, duration = 1400 }: { value: number; duration?: number }) {
  const reducedMotion = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (reducedMotion) return setShown(value);
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setShown(Math.round(value * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration, reducedMotion]);

  return <span className="tabular-nums">{shown}</span>;
}
