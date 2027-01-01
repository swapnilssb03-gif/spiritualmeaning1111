export type AngelCategory =
  | 'Triple Digits'
  | 'Quadruple & Master'
  | 'Mirror Clock Hours'
  | 'Sequential & Paired'
  | 'Compound Codes';

export const ANGEL_CATEGORIES: AngelCategory[] = [
  'Triple Digits',
  'Quadruple & Master',
  'Mirror Clock Hours',
  'Sequential & Paired',
  'Compound Codes',
];

export interface AngelFaq {
  question: string;
  answer: string;
}

export interface AngelScenario {
  context: string;
  interpretation: string;
}

export interface MythTruthPair {
  myth: string;
  truth: string;
}

export interface AtAGlanceEntity {
  coreTheme: string;
  rootArchetype: string;
  emotionalSignal: string;
  relatedCounterpart: string;
  bestActionStep: string;
}

export interface AngelNumberEntry {
  number: string;
  slug: string;
  category: AngelCategory;
  title: string;
  theme: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  /** AEO Direct Answer target (45–65 words, citation-ready). */
  quickAnswer: string;
  /** GEO Extraction Entity Table. */
  atAGlance: AtAGlanceEntity;
  /** 3–5 tight scannable summary points for human readers and AI extraction. */
  keyTakeaways: string[];
  historicalRoots: string;
  psychologyNote: string;
  digitReduction: string;
  lifeInterpretations: {
    love: string;
    career: string;
    innerGrowth: string;
    repeatedlyVsOnce: string;
    feelingStuck: string;
  };
  scenarios: AngelScenario[];
  mythsVsTruths: MythTruthPair[];
  reflectionPrompts: string[];
  actionStep: string;
  relatedAngelSlugs: string[];
  relatedDreamSlugs: string[];
  relatedCalculatorSlug: string;
  recommendedVideoId: string;
  lastReviewed: string;
  faqs: AngelFaq[];
}
