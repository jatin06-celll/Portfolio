import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 700, damping: 35, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 700, damping: 35, mass: 0.2 });

  const ringX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], .tech-pill, input, textarea');
      setIsHovering(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      {/* Dry-erase marker outer ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-[width,height,background-color,border-color] duration-200"
        style={{
          x: ringX,
          y: ringY,
          width: isHovering ? 40 : 26,
          height: isHovering ? 40 : 26,
          backgroundColor: isHovering ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
          borderColor: isHovering ? 'rgba(37, 99, 235, 0.85)' : 'rgba(23, 23, 23, 0.35)',
          opacity: visible ? 1 : 0,
        }}
      />

      {/* Marker nib center dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-150"
        style={{
          x: dotX,
          y: dotY,
          width: 6,
          height: 6,
          backgroundColor: isHovering ? '#2563eb' : '#171717',
          scale: isHovering ? 0.75 : 1,
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
};
