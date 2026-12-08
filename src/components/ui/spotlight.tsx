/**
 * Da 21st.dev: @ibelick/spotlight. Un alone del colore del logo segue il mouse dentro la scheda.
 * Va messo come primo figlio di un contenitore `relative overflow-hidden`. Solo con mouse.
 */
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { cn } from '@/lib/cn';

export function Spotlight({ size = 320, tone = 'blue', className }: { size?: number; tone?: 'blue' | 'red'; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const x = useSpring(0, { bounce: 0 });
  const y = useSpring(0, { bounce: 0 });
  const left = useTransform(x, (v) => v - size / 2);
  const top = useTransform(y, (v) => v - size / 2);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent || reduce || !window.matchMedia('(hover: hover)').matches) return;
    const move = (e: MouseEvent) => {
      const r = parent.getBoundingClientRect();
      x.set(e.clientX - r.left);
      y.set(e.clientY - r.top);
    };
    const enter = () => setOn(true);
    const leave = () => setOn(false);
    parent.addEventListener('mousemove', move);
    parent.addEventListener('mouseenter', enter);
    parent.addEventListener('mouseleave', leave);
    return () => {
      parent.removeEventListener('mousemove', move);
      parent.removeEventListener('mouseenter', enter);
      parent.removeEventListener('mouseleave', leave);
    };
  }, [reduce, x, y]);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={cn('pointer-events-none absolute -z-10 rounded-full transition-opacity duration-200', tone === 'red' ? 'spot-glow-red' : 'spot-glow', on ? 'opacity-60' : 'opacity-0', className)}
      style={{ width: size, height: size, left, top }}
    />
  );
}
