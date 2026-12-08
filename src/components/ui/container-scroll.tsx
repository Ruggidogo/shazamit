/**
 * Da 21st.dev: @manuarora700/container-scroll-animation, adattato ai token Shazam.
 * Il "foglio" arriva inclinato in prospettiva come una pagina appena uscita dalla stampante
 * e si raddrizza mentre si scorre. Niente cornice da tablet, niente ombre: filetto blu notte
 * e una pila di fogli dietro. Con movimento ridotto il foglio è già dritto.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export function ContainerScroll({ children, header }: { children: ReactNode; header?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const rotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [mobile ? 10 : 32, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : mobile ? [0.9, 1] : [0.86, 1]);
  const lift = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [mobile ? 32 : 80, 0]);
  // I fogli sotto si aprono a ventaglio e si richiudono quando il foglio è dritto
  const fanA = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-4, 0]);
  const fanB = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [3, 0]);

  return (
    <div ref={ref} className="relative">
      {header}
      <div className="relative" style={{ perspective: '1200px' }}>
        <motion.div aria-hidden="true" className="absolute inset-0 rounded-lg border border-border-strong bg-muted" style={{ rotate: fanA, y: lift, scale }} />
        <motion.div aria-hidden="true" className="absolute inset-0 rounded-lg border border-border-strong bg-surface" style={{ rotate: fanB, y: lift, scale }} />
        <motion.div className="relative origin-bottom" style={{ rotateX: rotate, scale, y: lift }}>
          {children}
        </motion.div>
      </div>
    </div>
  );
}
