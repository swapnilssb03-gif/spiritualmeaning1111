export const MASTER_NUMBERS = new Set([11, 22, 33]);

export interface ReductionResult {
  value: number;
  steps: number[];
  isMaster: boolean;
}

export function sumDigits(n: number): number {
  return String(Math.abs(Math.floor(n)))
    .split('')
    .reduce((acc, digit) => acc + Number(digit), 0);
}

export function reduceNumber(input: number, preserveMaster = true): ReductionResult {
  let current = Math.abs(Math.floor(input));
  const steps: number[] = [current];

  while (current > 9 && !(preserveMaster && MASTER_NUMBERS.has(current))) {
    current = sumDigits(current);
    steps.push(current);
  }

  return {
    value: current,
    steps,
    isMaster: preserveMaster && MASTER_NUMBERS.has(current),
  };
}

export interface LifePathMeaning {
  archetype: string;
  summary: string;
  gifts: string;
  lesson: string;
  action: string;
}

export const LIFE_PATH_MEANINGS: Record<number, LifePathMeaning> = {
  1: {
    archetype: 'The Pioneer',
    summary: 'Independent clarity, original initiative, and the courage to break quiet new ground.',
    gifts: 'Self-direction, vision, and calm decisiveness when others hesitate.',
    lesson: 'Pairing strong autonomy with openness to collaborative trust.',
    action: 'Lead one meaningful project from a blank page without over-explaining every step.',
  },
  2: {
    archetype: 'The Harmonizer',
    summary: 'Sensitivity to nuance, diplomatic warmth, and deep gifts for patient partnership.',
    gifts: 'Empathy, active listening, and weaving steady balance inside relationships.',
    lesson: 'Protecting personal boundaries without abandoning kindness.',
    action: 'Practice saying what you genuinely need before resenting what went unspoken.',
  },
  3: {
    archetype: 'The Storyteller',
    summary: 'Expressive vitality, imagination, and the ability to bring warmth and perspective into form.',
    gifts: 'Articulation, curiosity, creative synthesis, and uplifting presence.',
    lesson: 'Gathering scattered sparks into steady, finished craft.',
    action: 'Finish and share one creative idea that has been waiting for perfection.',
  },
  4: {
    archetype: 'The Architect',
    summary: 'Grounded integrity, dependable rhythm, and quiet pride in building things that last.',
    gifts: 'Discipline, practical structure, stewardship, and clear focus.',
    lesson: 'Staying supple when unexpected seasons ask plans to breathe.',
    action: 'Simplify one daily system so your foundations feel spacious rather than rigid.',
  },
  5: {
    archetype: 'The Wayfarer',
    summary: 'Adaptive curiosity, lived wisdom, and a spirit nourished by movement and discovery.',
    gifts: 'Resilience amid change, resourcefulness, and refreshing perspective.',
    lesson: 'Choosing freedom rooted in presence rather than restlessness.',
    action: 'Anchor your week around one intentional ritual while welcoming fresh experiences.',
  },
  6: {
    archetype: 'The Steward',
    summary: 'Quiet devotion, aesthetic care, and a gift for creating sanctuary inside home and community.',
    gifts: 'Responsibility, tenderness, harmony, and steady moral compass.',
    lesson: 'Offering care without quietly taking on burdens that are not yours.',
    action: 'Extend the same patience you offer others toward your own rest today.',
  },
  7: {
    archetype: 'The Contemplative',
    summary: 'Searching intelligence, intuitive depth, and devotion to truth beneath surface noise.',
    gifts: 'Discernment, quiet study, spiritual insight, and calm composure.',
    lesson: 'Sharing your inner wisdom instead of retreating permanently behind analysis.',
    action: 'Balance thoughtful solitude with one honest, unhurried conversation.',
  },
  8: {
    archetype: 'The Custodian',
    summary: 'Strategic clarity, stewardship of resources, and aligning ambition with quiet integrity.',
    gifts: 'Resilience, discernment, organizational leadership, and steady follow-through.',
    lesson: 'Separating personal worth from external achievement or control.',
    action: 'Align one financial or professional decision strictly with your longest-term values.',
  },
  9: {
    archetype: 'The Humanitarian',
    summary: 'Wide-hearted compassion, creative synthesis, and grace in honoring life’s full cycles.',
    gifts: 'Perspective, forgiveness, empathy, and quiet generosity.',
    lesson: 'Allowing completed chapters to close without guilt or clinging.',
    action: 'Set down one lingering expectation and invest that warmth in the present.',
  },
  11: {
    archetype: 'The Illuminator (Master Number)',
    summary: 'Heightened intuition, quiet sensitivity, and the call to translate insight into steadiness.',
    gifts: 'Pattern recognition, inspiring presence, and emotional attunement.',
    lesson: 'Grounding high sensitivity inside calm daily routines and clear boundaries.',
    action: 'Pair intuitive flashes with simple physical habits—rest, journaling, and slow walks.',
  },
  22: {
    archetype: 'The Master Builder (Master Number)',
    summary: 'Visionary imagination married to patient, durable execution in the practical world.',
    gifts: 'Seeing wide systems clearly and turning abstract ideals into useful structure.',
    lesson: 'Releasing self-imposed pressure by honoring sequential progress.',
    action: 'Break a long-horizon vision into four small, sturdy milestones this quarter.',
  },
  33: {
    archetype: 'The Compassionate Teacher (Master Number)',
    summary: 'Deep emotional stewardship, creative healing, and uplifting presence grounded in humility.',
    gifts: 'Nurturing wisdom, expressive clarity, and quiet service.',
    lesson: 'Remembering that sustainable compassion always begins with self-care.',
    action: 'Teach or encourage gently from lived experience rather than personal perfection.',
  },
};

export interface CycleYearInfo {
  yearNumber: number;
  label: string;
  theme: string;
  reflection: string;
}

export const PERSONAL_YEAR_THEMES: Record<number, CycleYearInfo> = {
  1: {
    yearNumber: 1,
    label: 'Seed & Initiation',
    theme: 'Fresh ground, clarity of purpose, and decisive beginnings.',
    reflection: 'Plant seeds with calm intention. What you begin cleanly now shapes the next nine-year arc.',
  },
  2: {
    yearNumber: 2,
    label: 'Patience & Partnership',
    theme: 'Quiet germination, diplomacy, listening, and trust.',
    reflection: 'Resist rushing visible outcomes. Tend relationships, collaborations, and emotional equilibrium.',
  },
  3: {
    yearNumber: 3,
    label: 'Expression & Vitality',
    theme: 'Voice, creativity, warmth, and social lightness.',
    reflection: 'Bring ideas into the daylight. Share your perspective honestly and welcome playful discovery.',
  },
  4: {
    yearNumber: 4,
    label: 'Foundation & Order',
    theme: 'Craft, steady routines, health, and durable systems.',
    reflection: 'Build the scaffolding beneath your ambitions. Consistency outshines urgency all year.',
  },
  5: {
    yearNumber: 5,
    label: 'Change & Movement',
    theme: 'Flexibility, pivots, new horizons, and curiosity.',
    reflection: 'Leave room in your plans for surprise. Outgrow stale scripts gracefully while staying anchored.',
  },
  6: {
    yearNumber: 6,
    label: 'Sanctuary & Care',
    theme: 'Home, devotion, mutual balance, and heart stewardship.',
    reflection: 'Nourish the relationships and physical spaces that restore your steadiness.',
  },
  7: {
    yearNumber: 7,
    label: 'Inquiry & Stillness',
    theme: 'Study, intuition, solitude, and inner refinement.',
    reflection: 'Favor depth over volume. Quiet reflection clarifies what genuinely deserves the coming years.',
  },
  8: {
    yearNumber: 8,
    label: 'Harvest & Stewardship',
    theme: 'Integrity, momentum, discernment, and practical reward.',
    reflection: 'Step into calm ownership of what you have cultivated, balancing ambition with generosity.',
  },
  9: {
    yearNumber: 9,
    label: 'Closure & Renewal',
    theme: 'Release, forgiveness, clearing space, and integration.',
    reflection: 'Complete lingering obligations with dignity so next year’s clean slate feels light and open.',
  },
};

export interface LifePathCalculation {
  birthDate: string;
  monthRaw: number;
  dayRaw: number;
  yearRaw: number;
  monthReduced: ReductionResult;
  dayReduced: ReductionResult;
  yearReduced: ReductionResult;
  totalBeforeFinal: number;
  lifePath: ReductionResult;
  personalYearTarget: number;
  personalYear: number;
  personalMonth: number;
  cycleRing: {
    calendarYear: number;
    personalYear: number;
    label: string;
    isSelected: boolean;
  }[];
  meaning: LifePathMeaning;
  personalYearInfo: CycleYearInfo;
}

export function calculateLifePathAndCycle(
  birthDate: string,
  targetYear = 2027,
  targetMonth = new Date().getMonth() + 1
): LifePathCalculation | null {
  const parts = birthDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;

  const [yearRaw, monthRaw, dayRaw] = parts;
  if (yearRaw < 1900 || yearRaw > 2100 || monthRaw < 1 || monthRaw > 12 || dayRaw < 1 || dayRaw > 31) {
    return null;
  }

  const monthReduced = reduceNumber(monthRaw, true);
  const dayReduced = reduceNumber(dayRaw, true);
  const yearReduced = reduceNumber(yearRaw, true);
  const totalBeforeFinal = monthReduced.value + dayReduced.value + yearReduced.value;
  const lifePath = reduceNumber(totalBeforeFinal, true);

  const calcPersonalYear = (calYear: number): number => {
    const sum = reduceNumber(monthRaw, false).value + reduceNumber(dayRaw, false).value + reduceNumber(calYear, false).value;
    return reduceNumber(sum, false).value;
  };

  const personalYear = calcPersonalYear(targetYear);
  const personalMonth = reduceNumber(personalYear + targetMonth, false).value;

  const startYear = targetYear - 4;
  const cycleRing = Array.from({ length: 9 }, (_, i) => {
    const calYear = startYear + i;
    const py = calcPersonalYear(calYear);
    return {
      calendarYear: calYear,
      personalYear: py,
      label: PERSONAL_YEAR_THEMES[py]?.label ?? '',
      isSelected: calYear === targetYear,
    };
  });

  return {
    birthDate,
    monthRaw,
    dayRaw,
    yearRaw,
    monthReduced,
    dayReduced,
    yearReduced,
    totalBeforeFinal,
    lifePath,
    personalYearTarget: targetYear,
    personalYear,
    personalMonth,
    cycleRing,
    meaning: LIFE_PATH_MEANINGS[lifePath.value] ?? LIFE_PATH_MEANINGS[1],
    personalYearInfo: PERSONAL_YEAR_THEMES[personalYear] ?? PERSONAL_YEAR_THEMES[1],
  };
}

const PYTHAGOREAN_MAP: Record<string, number> = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9,
};

const CHALDEAN_MAP: Record<string, number> = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

export interface NameSystemResult {
  rawTotal: number;
  reduced: ReductionResult;
  letters: { char: string; value: number }[];
  meaning: LifePathMeaning;
}

export function calculateNameVibration(input: string): {
  pythagorean: NameSystemResult;
  chaldean: NameSystemResult;
} | null {
  const cleaned = input.toUpperCase().replace(/[^A-Z]/g, '');
  if (!cleaned) return null;

  const pLetters = cleaned.split('').map((char) => ({ char, value: PYTHAGOREAN_MAP[char] ?? 0 }));
  const pTotal = pLetters.reduce((sum, item) => sum + item.value, 0);
  const pReduced = reduceNumber(pTotal, true);

  const cLetters = cleaned.split('').map((char) => ({ char, value: CHALDEAN_MAP[char] ?? 0 }));
  const cTotal = cLetters.reduce((sum, item) => sum + item.value, 0);
  const cReduced = reduceNumber(cTotal, true);

  return {
    pythagorean: {
      rawTotal: pTotal,
      reduced: pReduced,
      letters: pLetters,
      meaning: LIFE_PATH_MEANINGS[pReduced.value] ?? LIFE_PATH_MEANINGS[1],
    },
    chaldean: {
      rawTotal: cTotal,
      reduced: cReduced,
      letters: cLetters,
      meaning: LIFE_PATH_MEANINGS[cReduced.value] ?? LIFE_PATH_MEANINGS[1],
    },
  };
}

export interface CompatibilityResult {
  personA: LifePathCalculation;
  personB: LifePathCalculation;
  score: number;
  tone: string;
  summary: string;
  strengths: string[];
  lessons: string[];
}

export function calculateCompatibility(
  dateA: string,
  dateB: string
): CompatibilityResult | null {
  const personA = calculateLifePathAndCycle(dateA, 2027);
  const personB = calculateLifePathAndCycle(dateB, 2027);
  if (!personA || !personB) return null;

  const a = personA.lifePath.value > 9 ? reduceNumber(personA.lifePath.value, false).value : personA.lifePath.value;
  const b = personB.lifePath.value > 9 ? reduceNumber(personB.lifePath.value, false).value : personB.lifePath.value;

  const naturalPairs: Record<number, number[]> = {
    1: [1, 3, 5, 7],
    2: [2, 4, 6, 8],
    3: [1, 3, 5, 6, 9],
    4: [2, 4, 6, 8],
    5: [1, 3, 5, 7, 9],
    6: [2, 3, 6, 9],
    7: [1, 5, 7, 9],
    8: [2, 4, 6, 8],
    9: [3, 6, 7, 9],
  };

  let score = 74;
  let tone = 'Complementary Growth Pairing';
  if (a === b) {
    score = 89;
    tone = 'Mirrored Rhythm Pairing';
  } else if (naturalPairs[a]?.includes(b)) {
    score = 92 - (Math.abs(a - b) % 4) * 2;
    tone = 'Natural Harmony Pairing';
  } else if (Math.abs(a - b) === 4 || Math.abs(a - b) === 1) {
    score = 78;
    tone = 'Balancing Contrast Pairing';
  } else {
    score = 72 + ((a + b) % 7);
    tone = 'Conscious Bridge Pairing';
  }

  const sameElement = a % 2 === b % 2;

  return {
    personA,
    personB,
    score,
    tone,
    summary:
      a === b
        ? `Sharing the core rhythm of ${personA.meaning.archetype.toLowerCase()} creates immediate recognition. Celebrate how intuitively you understand one another while leaving space for fresh perspectives.`
        : sameElement
          ? `Life Path ${personA.lifePath.value} and Life Path ${personB.lifePath.value} move with a compatible underlying cadence—making steady dialogue and shared intentions come naturally.`
          : `Life Path ${personA.lifePath.value} and Life Path ${personB.lifePath.value} invite each other beyond comfort zones. When approached with curiosity instead of urgency, your differences balance one another remarkably well.`,
    strengths: [
      `${personA.meaning.archetype} brings ${personA.meaning.gifts.toLowerCase()}`,
      `${personB.meaning.archetype} brings ${personB.meaning.gifts.toLowerCase()}`,
      a === b
        ? 'Shared instinctive understanding of pacing, priorities, and quiet values.'
        : 'Combined strengths cover both perspective and grounded follow-through.',
    ],
    lessons: [
      personA.meaning.lesson,
      personB.meaning.lesson,
      'Return regularly to unhurried listening when stress narrows how you interpret each other’s tone.',
    ],
  };
}

export interface CustomNumberDecoding {
  input: string;
  sum: number;
  root: number;
  isMaster: boolean;
  coreTheme: string;
  love: string;
  career: string;
  spiritualGrowth: string;
  actionStep: string;
}

export function decodeCustomAngelNumber(raw: string): CustomNumberDecoding | null {
  const digitsOnly = raw.replace(/\D/g, '');
  if (!digitsOnly) return null;

  const digitSum = digitsOnly.split('').reduce((acc, d) => acc + Number(d), 0);
  const reduced = reduceNumber(digitSum, true);
  const baseMeaning = LIFE_PATH_MEANINGS[reduced.value] ?? LIFE_PATH_MEANINGS[1];
  const hasRepeating = /(.)\1/.test(digitsOnly);

  return {
    input: digitsOnly,
    sum: digitSum,
    root: reduced.value,
    isMaster: reduced.isMaster,
    coreTheme: `${baseMeaning.archetype} resonance (reduces to ${reduced.value})${hasRepeating ? ' with amplified repetition' : ''}.`,
    love: `In relationships, root number ${reduced.value} encourages ${baseMeaning.gifts.toLowerCase()} Notice how steadier communication reflects ${baseMeaning.lesson.toLowerCase()}`,
    career: `At work, lean into ${baseMeaning.archetype.toLowerCase()} clarity: ${baseMeaning.summary}`,
    spiritualGrowth: baseMeaning.summary,
    actionStep: baseMeaning.action,
  };
}
