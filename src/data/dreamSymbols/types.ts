export type DreamCategory =
  | 'Animals'
  | 'Water & Nature'
  | 'People & Relationships'
  | 'Flying & Falling'
  | 'Places & Transitions'
  | 'Symbols & Objects';

export const DREAM_CATEGORIES: DreamCategory[] = [
  'Animals',
  'Water & Nature',
  'People & Relationships',
  'Flying & Falling',
  'Places & Transitions',
  'Symbols & Objects',
];

export interface DreamFaq {
  question: string;
  answer: string;
}

export interface DreamVariation {
  title: string;
  detail: string;
}

export interface DreamAtAGlance {
  coreTheme: string;
  rootArchetype: string;
  emotionalSignal: string;
  relatedNumber: string;
  bestActionStep: string;
}

export interface DreamSymbolEntry {
  slug: string;
  symbol: string;
  category: DreamCategory;
  metaTitle: string;
  metaDescription: string;
  shortMeaning: string;
  /** AEO Direct Answer target (45–65 words, citation-ready). */
  quickSummary: string;
  /** GEO Extraction Entity Table. */
  atAGlance: DreamAtAGlance;
  /** 3–5 tight scannable summary points. */
  keyTakeaways: string[];
  psychologicalPerspective: string;
  culturalSymbolism: string;
  emotionMatrix: {
    fear: string;
    calm: string;
    curiosity: string;
    relief: string;
  };
  variations: DreamVariation[];
  reflectionPrompts: string[];
  nextStep: string;
  relatedDreamSlugs: string[];
  relatedAngelSlugs: string[];
  relatedCalculatorSlug: string;
  recommendedVideoId: string;
  lastReviewed: string;
  faqs: DreamFaq[];
}
