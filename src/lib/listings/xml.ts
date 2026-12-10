import { XMLParser } from 'fast-xml-parser';
import type { Listing, Tipus, Allapot } from './types';

/**
 * ingatlanszoftver.hu XML export beolvasása.
 *
 * A feed pontos formátumát még nem ismerjük. Ha megjön a mintafájl,
 * csak a MEZOK táblát és a `RECORD_PATH`-t kell hozzá igazítani.
 * Minden mezőnévhez több jelöltet is meg lehet adni, az első talált nyer.
 */
const RECORD_PATH = ['ingatlanok', 'ingatlan']; // pl. <ingatlanok><ingatlan>…</ingatlan></ingatlanok>

const MEZOK = {
  id: ['id', 'azonosito', 'ref', 'hirdetes_id'],
  cim: ['cim', 'title', 'megnevezes'],
  ugylet: ['ugylet', 'tranzakcio', 'transaction'],
  tipus: ['tipus', 'type', 'kategoria'],
  ar: ['ar', 'price', 'vetelar'],
  varos: ['varos', 'telepules', 'city'],
  varosresz: ['varosresz', 'kerulet', 'district'],
  alapterulet: ['alapterulet', 'terulet', 'size'],
  telekterulet: ['telekterulet', 'telek', 'plot_size'],
  szobak: ['szobak', 'szobaszam', 'rooms'],
  allapot: ['allapot', 'condition'],
  leiras: ['leiras', 'description'],
  kepek: ['kepek', 'images', 'fotok'],
  referens: ['referens', 'agent', 'ertekesito'],
  frissitve: ['frissitve', 'modositva', 'updated'],
} as const;

function pick(rec: Record<string, unknown>, keys: readonly string[]): unknown {
  for (const k of keys) if (rec[k] !== undefined && rec[k] !== '') return rec[k];
  return undefined;
}
const num = (v: unknown) => {
  if (v === undefined) return undefined;
  const n = Number(String(v).replace(/[^\d.,]/g, '').replace(',', '.'));
  return Number.isFinite(n) ? n : undefined;
};
const str = (v: unknown) => (v === undefined ? '' : String(v).trim());

function toTipus(v: string): Tipus {
  const s = v.toLowerCase();
  if (s.includes('lakás') || s.includes('lakas') || s.includes('flat')) return 'lakás';
  if (s.includes('ház') || s.includes('haz') || s.includes('house')) return 'ház';
  if (s.includes('telek') || s.includes('plot')) return 'telek';
  if (s.includes('üzlet') || s.includes('iroda') || s.includes('commercial')) return 'üzlet';
  return 'egyéb';
}
function toAllapot(v: string): Allapot {
  const s = v.toLowerCase();
  if (s.includes('új')) return 'új építésű';
  if (s.includes('felújított')) return 'felújított';
  if (s.includes('felújítandó')) return 'felújítandó';
  if (s.includes('jó') || s.includes('átlagos')) return 'jó';
  return 'ismeretlen';
}
function toKepek(v: unknown): string[] {
  if (!v) return [];
  if (typeof v === 'string') return [v];
  if (Array.isArray(v)) return v.flatMap(toKepek);
  if (typeof v === 'object') {
    const o = v as Record<string, unknown>;
    return toKepek(o.kep ?? o.image ?? o.url ?? o['#text']);
  }
  return [];
}

export async function loadXml(url: string): Promise<Listing[]> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`XML feed letöltése sikertelen: ${res.status}`);
  const xml = await res.text();
  const parsed = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '' }).parse(xml);

  let node: unknown = parsed;
  for (const p of RECORD_PATH) node = (node as Record<string, unknown>)?.[p];
  const records = (Array.isArray(node) ? node : node ? [node] : []) as Record<string, unknown>[];

  return records.map((r): Listing => {
    const allapot = toAllapot(str(pick(r, MEZOK.allapot)));
    return {
      id: str(pick(r, MEZOK.id)),
      cim: str(pick(r, MEZOK.cim)),
      ugylet: str(pick(r, MEZOK.ugylet)).toLowerCase().includes('kiad') ? 'kiadó' : 'eladó',
      tipus: toTipus(str(pick(r, MEZOK.tipus))),
      ar: num(pick(r, MEZOK.ar)) ?? 0,
      varos: str(pick(r, MEZOK.varos)) || 'Pápa',
      varosresz: str(pick(r, MEZOK.varosresz)) || undefined,
      alapterulet: num(pick(r, MEZOK.alapterulet)),
      telekterulet: num(pick(r, MEZOK.telekterulet)),
      szobak: num(pick(r, MEZOK.szobak)),
      allapot,
      ujEpitesu: allapot === 'új építésű',
      leiras: str(pick(r, MEZOK.leiras)),
      kepek: toKepek(pick(r, MEZOK.kepek)),
      referens: str(pick(r, MEZOK.referens)) || undefined,
      frissitve: str(pick(r, MEZOK.frissitve)) || undefined,
    };
  }).filter((l) => l.id);
}
