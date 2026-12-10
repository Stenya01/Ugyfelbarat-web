import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Támogatási oldalak: src/content/tamogatasok/*.md
// Új támogatás = új .md fájl ugyanezekkel a mezőkkel.
const tamogatasok = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tamogatasok' }),
  schema: z.object({
    cim: z.string(),
    rovid: z.string(),
    kiemeles: z.string(),       // pl. "fix 3% / 5%"
    sorrend: z.number().default(99),
    frissitve: z.string(),      // utoljára ellenőrizve
    ellenorizve: z.boolean().default(false),
    forras: z.string().optional(),
  }),
});

export const collections = { tamogatasok };
