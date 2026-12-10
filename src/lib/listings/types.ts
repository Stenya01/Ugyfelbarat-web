/**
 * Egy hirdetés az oldal saját, forrásfüggetlen formátumában.
 * Bármilyen adatforrás (mintaadat, ingatlanszoftver.hu XML, később API)
 * erre a formára alakítja az adatot, így az oldalak kódja nem változik.
 */
export type Tipus = 'lakás' | 'ház' | 'telek' | 'üzlet' | 'egyéb';
export type Ugylet = 'eladó' | 'kiadó';
export type Allapot = 'új építésű' | 'felújított' | 'jó' | 'felújítandó' | 'ismeretlen';

export interface Listing {
  id: string;
  cim: string;          // hirdetés címe
  ugylet: Ugylet;
  tipus: Tipus;
  ar: number;           // Ft (kiadónál havi díj)
  varos: string;
  varosresz?: string;
  alapterulet?: number; // m²
  telekterulet?: number;// m²
  szobak?: number;
  allapot: Allapot;
  ujEpitesu: boolean;   // a Wekerle Plusz 3% vs 5% miatt fontos
  leiras: string;
  kepek: string[];      // kép URL-ek, az első a borítókép
  referens?: string;
  kiemelt?: boolean;
  frissitve?: string;   // ISO dátum
}
