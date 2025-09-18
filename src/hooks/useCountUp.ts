import React, { useState, useEffect } from 'react';
interface useCountUpProps {
  start: number;
  end: number;
  duration: number;
  isActive: Boolean;
}
const useCountUp = ({
  start,
  end,
  duration = 2,
  isActive,
}: useCountUpProps): number => {
  const [count, setCount] = useState(start);

  useEffect(() => {
    if (!isActive) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min(
        (timestamp - startTimestamp) / (duration * 1000),
        1
      );
      setCount(Math.floor(start + (end - start) * progress));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
    return () => {
      startTimestamp = null;
    };
  }, [start, end, duration, isActive]);

  return count;
};

export { useCountUp };
