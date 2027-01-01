import type { DreamSymbolEntry } from './types';
import { DREAM_BATCH_1 } from './batch1';
import { DREAM_BATCH_2 } from './batch2';
import { DREAM_BATCH_3 } from './batch3';
import { DREAM_BATCH_4 } from './batch4';
import { DREAM_BATCH_5 } from './batch5';

export * from './types';

export const DREAM_SYMBOLS: DreamSymbolEntry[] = [
  ...DREAM_BATCH_1,
  ...DREAM_BATCH_2,
  ...DREAM_BATCH_3,
  ...DREAM_BATCH_4,
  ...DREAM_BATCH_5,
];

export const getDreamBySlug = (slug: string): DreamSymbolEntry | undefined =>
  DREAM_SYMBOLS.find((entry) => entry.slug === slug);
