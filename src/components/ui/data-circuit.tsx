/**
 * Circuito dati, adattato da 21st.dev @LegionWebDev/cpu-architecture.
 * Al posto della CPU: i vostri sistemi (ERP, PIM, AS/400, Excel) mandano impulsi al motore
 * di composizione, che li fa uscire come documenti (Stampa, PDF, Web, Email).
 * Colori del logo; con movimento ridotto le linee sono ferme e gli impulsi spariscono.
 */
import { useId } from 'react';
import { cn } from '@/lib/cn';

const IN = ['ERP', 'PIM', 'AS/400', 'Excel'];
const OUT = ['Stampa', 'PDF', 'Web', 'Email'];
const Y = [18, 46, 74, 102];

// Percorsi con curve morbide: da sinistra al motore (x 100-140, y 40-80) e dal motore a destra
const inPath = (y: number, i: number) => {
  const ty = 48 + i * 8;
  const mid = 52 + i * 8;
  return y < ty
    ? `M 34 ${y} H ${mid} q 6 0 6 6 V ${ty - 6} q 0 6 6 6 H 100`
    : y > ty
      ? `M 34 ${y} H ${mid} q 6 0 6 -6 V ${ty + 6} q 0 -6 6 -6 H 100`
      : `M 34 ${y} H 100`;
};
const outPath = (y: number, i: number) => {
  const sy = 48 + i * 8;
  const mid = 188 - i * 8;
  return y < sy
    ? `M 140 ${sy} H ${mid - 12} q 6 0 6 -6 V ${y + 6} q 0 -6 6 -6 H 206`
    : y > sy
      ? `M 140 ${sy} H ${mid - 12} q 6 0 6 6 V ${y - 6} q 0 6 6 6 H 206`
      : `M 140 ${sy} H 206`;
};

export function DataCircuit({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const paths = [...IN.map((_, i) => inPath(Y[i], i)), ...OUT.map((_, i) => outPath(Y[i], i))];

  return (
    <svg viewBox="0 0 240 120" className={cn('h-auto w-full', className)} role="img" aria-label="I dati di ERP, PIM, AS/400 ed Excel entrano nel motore di composizione ed escono come stampa, PDF, web ed email">
      <defs>
        <radialGradient id={`${uid}-r`}>
          <stop offset="0%" className="stop-white" />
          <stop offset="40%" className="stop-red" />
          <stop offset="100%" className="stop-clear" />
        </radialGradient>
        <radialGradient id={`${uid}-b`}>
          <stop offset="0%" className="stop-white" />
          <stop offset="40%" className="stop-blue" />
          <stop offset="100%" className="stop-clear" />
        </radialGradient>
      </defs>

      {/* binari */}
      <g fill="none" strokeWidth="0.5" className="stroke-border-on-ink">
        {paths.map((d, i) => (
          <path key={d} d={d} pathLength={100} className="circuit-path" style={{ animationDelay: `${i * 0.08}s` }} />
        ))}
      </g>

      {/* impulsi */}
      {paths.map((d, i) => (
        <circle
          key={`dot-${d}`}
          r="3"
          fill={`url(#${uid}-${i < 4 ? 'b' : 'r'})`}
          className="circuit-dot"
          style={{ offsetPath: `path('${d}')`, animationDelay: `${(i % 4) * 0.7 + (i < 4 ? 0 : 1.6)}s` }}
        />
      ))}

      {/* sorgenti e uscite */}
      {IN.map((t, i) => (
        <g key={t}>
          <rect x="2" y={Y[i] - 5} width="32" height="10" rx="5" className="fill-ink stroke-border-on-ink" strokeWidth="0.5" />
          <text x="18" y={Y[i] + 1.8} textAnchor="middle" fontSize="5" className="fill-on-ink-subtle font-sans">
            {t}
          </text>
        </g>
      ))}
      {OUT.map((t, i) => (
        <g key={t}>
          <rect x="206" y={Y[i] - 5} width="32" height="10" rx="5" className="fill-ink stroke-accent" strokeWidth="0.5" />
          <text x="222" y={Y[i] + 1.8} textAnchor="middle" fontSize="5" className="fill-on-ink font-sans">
            {t}
          </text>
        </g>
      ))}

      {/* motore */}
      <rect x="100" y="38" width="40" height="44" rx="6" className="fill-ink-hover stroke-accent-on-ink" strokeWidth="0.6" />
      <rect x="103" y="41" width="34" height="38" rx="4" fill="none" className="chip-pulse stroke-accent" strokeWidth="0.4" />
      <text x="120" y="58" textAnchor="middle" fontSize="5.5" fontWeight="700" className="fill-on-ink font-sans" letterSpacing="0.6">
        SHAZAM
      </text>
      <text x="120" y="66" textAnchor="middle" fontSize="3.6" className="fill-accent-on-ink font-sans">
        motore documenti
      </text>
    </svg>
  );
}
