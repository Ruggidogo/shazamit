/**
 * Tailwind theme = design-system/MASTER.md, 1:1.
 * Le chiavi principali SOSTITUISCONO i default di Tailwind (non `extend`):
 * qualsiasi valore fuori dal design system semplicemente non esiste come classe.
 */

/** §4 Palette */
const colors = {
  transparent: 'transparent',
  current: 'currentColor',
  // Carta e inchiostro (v3 "Prova di stampa")
  canvas: '#F5F5F2',
  surface: '#FFFFFF',
  muted: '#EBEBE6',
  ink: { DEFAULT: '#111111', hover: '#262626' },
  fg: { DEFAULT: '#111111', muted: '#595959' },
  secondary: '#333333',
  // Rosso Shazam, dal logo: colore "a tinta piatta" per CTA, link e stati attivi
  accent: { DEFAULT: '#C92E27', hover: '#A3221C' },
  'on-accent': '#FFFFFF',
  // Blu Shazam, dal logo: solo per segni di registro e dettagli di stampa
  brand: { blue: '#136C8D' },
  // Inchiostri di quadricromia: solo per la barra di controllo colore, mai per testo
  // Finiture del catalogo dimostrativo in home (solo illustrazione)
  finish: { rovere: '#B8875A', noce: '#6B4A2F', bianco: '#E9E7E1', antracite: '#3C3C3C' },
  cmyk: { c: '#00A0E3', m: '#E5007E', y: '#FFED00', k: '#111111' },
  border: { DEFAULT: '#DADAD5', strong: '#767676' },
  ring: '#111111',
  danger: '#C92E27',
  'on-danger': '#FFFFFF',
  // Superfici scure (inchiostro pieno)
  'on-ink': { DEFAULT: '#FFFFFF', subtle: '#CFCFCF', muted: '#9E9E9E' },
  'accent-on-ink': { DEFAULT: '#FF6F61', hover: '#FF948A' },
  'ink-on-accent': '#111111',
  'border-on-ink': '#3A3A3A',
  'ring-on-ink': '#FFFFFF',
};

/** §6 Spacing (unità 4px) + altezza header (§6 Layout) */
const spacing = {
  0: '0px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  6: '24px',
  8: '32px',
  12: '48px',
  16: '64px',
  24: '96px',
  5: '20px',
  10: '40px',
  11: '44px',
  14: '56px',
  20: '80px',
  28: '112px',
  32: '128px',
  48: '192px',
  header: '72px',
};

/** §5.1 Scala tipografica: [size, { lineHeight, letterSpacing, fontWeight }] */
const fontSize = {
  caption: ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0em', fontWeight: '500' }],
  eyebrow: ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0.08em', fontWeight: '500' }],
  body: ['1rem', { lineHeight: '1.625rem', letterSpacing: '0em', fontWeight: '400' }],
  'body-lg': ['1.125rem', { lineHeight: '1.75rem', letterSpacing: '0em', fontWeight: '400' }],
  lead: ['1.25rem', { lineHeight: '1.875rem', letterSpacing: '0em', fontWeight: '400' }],
  h4: ['1.5rem', { lineHeight: '1.9rem', letterSpacing: '0em', fontWeight: '600' }],
  h3: ['2.125rem', { lineHeight: '2.5rem', letterSpacing: '-0.01em', fontWeight: '500' }],
  h2: ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.02', letterSpacing: '-0.02em', fontWeight: '500' }],
  h1: ['clamp(2.75rem, 6vw, 5.25rem)', { lineHeight: '1', letterSpacing: '-0.02em', fontWeight: '500' }],
  display: ['clamp(3.25rem, 8.5vw, 7.5rem)', { lineHeight: '0.95', letterSpacing: '-0.03em', fontWeight: '500' }],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // §7 Breakpoint (mobile-first, base = 375)
    screens: { md: '768px', lg: '1024px', xl: '1440px' },
    colors,
    spacing,
    fontSize,
    // §5 Font: solo Space Grotesk e DM Sans
    // v3.1: Newsreader (serif editoriale a basso contrasto, leggibile anche grande) per i titoli, Public Sans per il testo
    fontFamily: {
      display: ['"Newsreader Variable"', '"Newsreader"', 'Georgia', 'serif'],
      sans: ['"Public Sans"', 'Arial', 'sans-serif'],
    },
    fontWeight: { regular: '400', medium: '500', semibold: '600', bold: '700' },
    letterSpacing: { normal: '0em', eyebrow: '0.08em', widest: '0.16em' },
    lineHeight: {},
    // §8 Forme: niente pill
    borderRadius: { none: '0px', sm: '0px', md: '0px' },
    borderWidth: { DEFAULT: '1px', 0: '0px' },
    borderColor: ({ theme }) => ({ ...theme('colors'), DEFAULT: colors.border.DEFAULT }),
    outlineWidth: { 2: '2px' },
    outlineOffset: { 2: '2px' },
    // §11 Divieti: nessuna ombra, nessun gradiente, nessun blur/glass
    boxShadow: { none: 'none' },
    dropShadow: {},
    backgroundImage: {},
    gradientColorStops: {},
    blur: {},
    backdropBlur: {},
    // §6 Layout
    maxWidth: { none: 'none', full: '100%', container: '1280px', prose: '65ch', measure: '60rem' },
    // §10 Interazione: hover 200ms ease-out
    transitionDuration: { DEFAULT: '200ms', 200: '200ms' },
    transitionTimingFunction: { DEFAULT: 'ease-out', out: 'ease-out' },
    // Stato attivo delle tab Radix senza varianti arbitrarie
    data: { active: 'state="active"' },
    extend: { minHeight: { 11: '44px', 'screen-60': '60vh' } },
  },
  plugins: [],
};
