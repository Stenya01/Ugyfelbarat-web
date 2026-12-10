import data from '../../data/sample-listings.json';
import type { Listing } from './types';

/** Mintaadat, amíg nincs meg az ingatlanszoftver.hu XML feed. */
export async function loadSample(): Promise<Listing[]> {
  return data as Listing[];
}
