import type { AngelNumberEntry } from './types';
import { ANGEL_BATCH_1 } from './batch1';
import { ANGEL_BATCH_2 } from './batch2';
import { ANGEL_BATCH_3 } from './batch3';
import { ANGEL_BATCH_4 } from './batch4';
import { ANGEL_BATCH_5 } from './batch5';

export * from './types';

export const ANGEL_NUMBERS: AngelNumberEntry[] = [
  ...ANGEL_BATCH_1,
  ...ANGEL_BATCH_2,
  ...ANGEL_BATCH_3,
  ...ANGEL_BATCH_4,
  ...ANGEL_BATCH_5,
];

export const getAngelBySlug = (slug: string): AngelNumberEntry | undefined =>
  ANGEL_NUMBERS.find((entry) => entry.slug === slug);

export const getAngelByNumber = (num: string): AngelNumberEntry | undefined =>
  ANGEL_NUMBERS.find((entry) => entry.number === num.trim());
