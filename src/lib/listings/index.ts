import type { Listing } from './types';
import { loadSample } from './sample';
import { loadXml } from './xml';

export type { Listing } from './types';

let cache: Promise<Listing[]> | undefined;

/**
 * Az összes hirdetés. A forrást a LISTINGS_SOURCE környezeti változó dönti el
 * (sample | xml). Építéskor fut le, a kész oldal statikus.
 * Ha az XML nem érhető el, mintaadat helyett hibát dob, hogy ne menjen ki üres oldal.
 */
export function getListings(): Promise<Listing[]> {
  if (!cache) {
    const source = import.meta.env.LISTINGS_SOURCE ?? process.env.LISTINGS_SOURCE ?? 'sample';
    const url = import.meta.env.LISTINGS_XML_URL ?? process.env.LISTINGS_XML_URL;
    cache = source === 'xml' && url ? loadXml(url) : loadSample();
  }
  return cache;
}

export async function getListing(id: string) {
  return (await getListings()).find((l) => l.id === id);
}
