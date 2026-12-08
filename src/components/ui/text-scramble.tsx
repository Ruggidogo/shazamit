/**
 * Da 21st.dev: @ibelick/text-scramble. Il testo si "decifra" carattere per carattere
 * quando entra nello schermo. L'HTML statico contiene già il testo vero (SEO), gli screen
 * reader leggono sempre quello; con movimento ridotto non si anima.
 */
import { useEffect, useRef, useState, type ElementType } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>';

export function TextScramble({
  children,
  as: Tag = 'span',
  className,
  duration = 1.1,
  speed = 0.035,
}: {
  children: string;
  as?: ElementType;
  className?: string;
  duration?: number;
  speed?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduce = useReducedMotion();
  const [text, setText] = useState(children);

  useEffect(() => {
    if (!inView || reduce) return;
    const steps = duration / speed;
    let step = 0;
    const t = setInterval(() => {
      const p = step / steps;
      let out = '';
      for (let i = 0; i < children.length; i++) {
        const ch = children[i];
        out += ch === ' ' || p * children.length > i ? ch : CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      setText(out);
      if (++step > steps) {
        clearInterval(t);
        setText(children);
      }
    }, speed * 1000);
    return () => clearInterval(t);
  }, [inView, reduce, children, duration, speed]);

  return (
    <Tag ref={ref} className={className} aria-label={children}>
      <span aria-hidden="true">{text}</span>
    </Tag>
  );
}
