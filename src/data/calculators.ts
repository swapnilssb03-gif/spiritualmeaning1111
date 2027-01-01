import { SITE_CONFIG } from '../config/site';

export interface CalculatorFaq {
  question: string;
  answer: string;
}

export interface CalculatorMeta {
  id: 'life-path' | 'angel-decoder' | 'name-vibration' | 'compatibility';
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  formulaHeading: string;
  formulaSteps: string[];
  edgeCaseNote: string;
  faqs: CalculatorFaq[];
}

export const CALCULATORS: CalculatorMeta[] = [
  {
    id: 'life-path',
    slug: '2027-personal-year-calculator',
    path: '/calculators/2027-personal-year-calculator/',
    title: 'Life Path & 2027 Personal Year Calculator',
    shortTitle: '2027 Personal Year',
    metaTitle: '2027 Personal Year & Life Path Calculator | Spiritual Meaning',
    metaDescription:
      'Calculate your exact Life Path Number (preserving Master Numbers 11, 22, and 33) and explore your interactive 2027 9-year Personal Year cycle chart for free.',
    summary:
      'Enter your birth date to compute your Life Path archetype, 2027 Personal Year theme, Personal Month rhythm, and interactive nine-year cycle ring.',
    formulaHeading: 'How the Life Path & 2027 Personal Year Formulas Work',
    formulaSteps: [
      'Life Path Number: Reduce your birth month, birth day, and four-digit birth year separately to single digits—while preserving Master Numbers 11, 22, and 33—then add those three results and reduce again unless the sum is a Master Number.',
      '2027 Personal Year: Add your reduced birth month + reduced birth day + the reduced target calendar year (2 + 0 + 2 + 7 = 11 → 2), then reduce the total to a single digit from 1 to 9.',
      'Personal Month: Add your Personal Year number to the current calendar month (1–12) and reduce to a single digit from 1 to 9 to map shorter seasonal shifts.',
    ],
    edgeCaseNote:
      'Note on Master Numbers: Traditional Pythagorean practice preserves 11, 22, and 33 during Life Path calculation because their double digits signify intensified themes of intuition, architecture, and compassionate teaching. By contrast, Personal Year cycles normally reduce to 1–9 so each year occupies a clear rung on the nine-year arc.',
    faqs: [
      {
        question: 'When does a Personal Year actually begin?',
        answer:
          'Most modern numerologists transition the Personal Year cleanly on January 1 to align with the calendar year, though some also notice themes building gradually from October or after their birthday.',
      },
      {
        question: 'Why did 2027 reduce to 2 (via 11) in the Universal Year?',
        answer:
          'Adding 2 + 0 + 2 + 7 gives 11, which reduces to Universal Year 2—emphasizing patience, collaboration, diplomacy, and building on fresh ground initiated during 2026.',
      },
      {
        question: 'Is a Master Number "better" than a single-digit Life Path?',
        answer:
          'No. Master Numbers carry heightened sensitivity alongside higher self-discipline lessons—every Life Path from 1 through 9 and 11, 22, 33 holds equal depth and dignity.',
      },
      {
        question: 'Are my birth dates stored on a server?',
        answer:
          'No. Every calculation runs locally inside your browser, and your last-used date stays privately in localStorage so you can revisit it anytime.',
      },
    ],
  },
  {
    id: 'angel-decoder',
    slug: 'angel-number-decoder',
    path: '/calculators/angel-number-decoder/',
    title: 'Angel Number Decoder & Personal Sign Logger',
    shortTitle: 'Angel Decoder',
    metaTitle: 'Angel Number Decoder & Personal Sign Logger | Spiritual Meaning',
    metaDescription:
      'Decode any repeating angel number or custom multi-digit sequence with digit reduction, grounded psychology notes, and a private browser Sign Logger.',
    summary:
      'Look up core sequences (000–1212) or decode any custom number via digit reduction—and save dated sightings with context privately in your browser.',
    formulaHeading: 'How Angel Number Digit Reduction Works',
    formulaSteps: [
      'Direct Archetype Match: Recognized sequences (such as 111, 444, 777, or 1111) map to dedicated editorial guides exploring history, psychology, and everyday life contexts.',
      'Digit-Reduction Fallback: Custom numbers (for example, 382 or 1414) are summed digit by digit until they reduce to a single root digit (1–9) or Master Number (11, 22, 33).',
      'Contextual Reflection: Repetition amplifies attention, while the note you record—location, mood, and active decision—provides the real personal context.',
    ],
    edgeCaseNote:
      'Psychology note: Human memory naturally preserves vivid coincidences via the frequency illusion (Baader-Meinhof phenomenon). Logging every sighting neutrally helps you observe actual recurring themes rather than cherry-picking only anxious moments.',
    faqs: [
      {
        question: 'Where are my logged signs saved?',
        answer:
          'Everything you log stays privately in your own browser via localStorage. No account is required, and you can export a clean plain-text copy anytime.',
      },
      {
        question: 'How do I decode a four-digit number not listed on the site?',
        answer:
          'Enter any digit sequence above—our decoder adds the digits together and reduces them to their core root archetype, noting repeating pairs for context.',
      },
      {
        question: 'Should I log every single number I see?',
        answer:
          'No—logging only sequences that genuinely catch your pause keeps the practice calm, light, and reflective rather than compulsive.',
      },
      {
        question: 'Can I pair the Sign Logger with the Free 2027 Workbook?',
        answer: `Yes. The ${SITE_CONFIG.workbook.title} includes printable monthly tracking tables designed to work alongside this digital logger.`,
      },
    ],
  },
  {
    id: 'name-vibration',
    slug: 'name-numerology-calculator',
    path: '/calculators/name-numerology-calculator/',
    title: 'Pythagorean vs. Chaldean Name Numerology Calculator',
    shortTitle: 'Name Numerology',
    metaTitle: 'Pythagorean & Chaldean Name Numerology Calculator | Spiritual Meaning',
    metaDescription:
      'Compare Pythagorean (1–9) and Chaldean (1–8) expression numbers side by side for any name, creative project, brand, or intention with letter-by-letter breakdown.',
    summary:
      'Enter a full name, brand title, or personal intention to compare classical Pythagorean and Chaldean systems side by side.',
    formulaHeading: 'Comparing Pythagorean vs. Chaldean Letter Charts',
    formulaSteps: [
      'Pythagorean System (1–9): Assigns the Latin alphabet sequentially across digits 1 through 9 (A=1, B=2 ... I=9, J=1). Widely favored in modern Western self-reflection.',
      'Chaldean System (1–8): An older Babylonian-linked chart assigning letters from 1 through 8 based on traditional phonetic vibration—omitting 9 from individual letter assignments.',
      'Reduction: Sum all letter values inside the chosen system, then reduce down to a core single digit (1–9) or Master Number (11, 22, 33).',
    ],
    edgeCaseNote:
      'Differences between the two results are completely normal—neither system overrides the other. Treat Pythagorean as your everyday modern lens and Chaldean as a complementary phonetic reflection.',
    faqs: [
      {
        question: 'Why does Chaldean numerology omit the number 9 from letters?',
        answer:
          'Historical Chaldean tradition treated 9 as sacred and indivisible, reserving it strictly for final compound sums rather than individual phonetic letters.',
      },
      {
        question: 'Should I enter my birth name or current everyday name?',
        answer:
          'Try both! Birth names reflect foundational themes, while an everyday or chosen name mirrors how you currently express yourself.',
      },
      {
        question: 'Can I test a YouTube channel or business name?',
        answer:
          'Yes—many writers and creators enjoy comparing the symbolic tone of project titles alongside their audience mission.',
      },
      {
        question: 'Does letter spacing, punctuation, or capitalization affect the math?',
        answer:
          'No. The calculator strips spaces and punctuation automatically and evaluates strictly English letters A–Z.',
      },
    ],
  },
  {
    id: 'compatibility',
    slug: 'life-path-compatibility-calculator',
    path: '/calculators/life-path-compatibility-calculator/',
    title: 'Two-Person Life Path Compatibility Calculator',
    shortTitle: 'Compatibility',
    metaTitle: 'Life Path Compatibility Calculator (Two Birth Dates) | Spiritual Meaning',
    metaDescription:
      'Compare two birth dates to explore Life Path rhythm, shared strengths, communication balance, and mutual growth lessons for reflection.',
    summary:
      'Compare two birth dates to explore natural harmony, complementary strengths, and practical communication lessons—framed gently without fatalism.',
    formulaHeading: 'How Life Path Pairing Reflection Works',
    formulaSteps: [
      'Individual Calculation: Both birth dates are reduced accurately using the standard Pythagorean formula preserving Master Numbers 11, 22, and 33.',
      'Harmony Lens: Comparing base rhythm (odd/independent vs. even/cooperative tendencies and classic complementary groupings) highlights natural ease versus balancing contrast.',
      'Growth Focus: Every pairing offers distinct strengths and stretch points—shared self-awareness always outweighs any static percentage.',
    ],
    edgeCaseNote:
      'Important framing: Numerology compatibility scores are creative conversation starters, never verdicts on a real relationship. Kindness, accountability, shared values, and healthy communication define lasting bonds.',
    faqs: [
      {
        question: 'Does a lower compatibility percentage mean a relationship cannot work?',
        answer:
          'Not at all. Contrasting numbers often create deeply rewarding partnerships precisely because each person brings strengths the other naturally lacks.',
      },
      {
        question: 'Can I use this for friendships or creative co-founders?',
        answer:
          'Yes—comparing communication rhythms is equally insightful for close friendships, siblings, and collaborative work partnerships.',
      },
      {
        question: 'How are Master Numbers handled in compatibility?',
        answer:
          'Both individual Master Numbers are preserved and displayed cleanly, then mapped to their root cadence (11→2, 22→4, 33→6) for pairing themes.',
      },
      {
        question: 'Is this calculation scientifically validated?',
        answer:
          'No—like all numerology tools here, it is designed solely for thoughtful reflection, curiosity, and meaningful dialogue.',
      },
    ],
  },
];

export const getCalculatorBySlug = (slug: string): CalculatorMeta | undefined =>
  CALCULATORS.find((c) => c.slug === slug);
