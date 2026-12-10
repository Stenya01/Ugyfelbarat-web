import type { Listing } from './listings';

export const formatFt = (n: number) =>
  new Intl.NumberFormat('hu-HU', { maximumFractionDigits: 0 }).format(Math.round(n)) + ' Ft';

export function formatAr(l: Pick<Listing, 'ar' | 'ugylet'>) {
  if (l.ugylet === 'kiadó') return `${formatFt(l.ar)}/hó`;
  if (l.ar >= 1_000_000) {
    const m = l.ar / 1_000_000;
    return `${m.toLocaleString('hu-HU', { maximumFractionDigits: 1 })} M Ft`;
  }
  return formatFt(l.ar);
}

/** Annuitásos havi törlesztő. kamat: éves %, ev: futamidő években. */
export function haviTorleszto(osszeg: number, kamat: number, ev: number) {
  const r = kamat / 100 / 12;
  const n = ev * 12;
  if (r === 0) return osszeg / n;
  return (osszeg * r) / (1 - Math.pow(1 + r, -n));
}
