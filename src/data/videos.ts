export type VideoTopic = 'Dream Meanings' | 'Angel Numbers' | 'Spiritual Awakening';

export interface VideoEntry {
  id: string;
  title: string;
  topic: VideoTopic;
  duration: string;
  summary: string;
  // Paste the 11-character YouTube video ID once published (e.g. "dQw4w9WgXcQ").
  youtubeId: string;
  youtubeUrl: string;
  motif: string;
}

export const CHANNEL_URL = 'https://www.youtube.com/@spiritualmeaning1111/';

export const VIDEOS: VideoEntry[] = [
  {
    id: 'vid-1111',
    title: 'Why You Keep Seeing 1111 Right Before a Major Shift',
    topic: 'Angel Numbers',
    duration: '12:40',
    summary:
      'A grounded look at the 11:11 archway, selective attention, and how to turn a repeating clock glance into calm alignment.',
    youtubeId: '',
    youtubeUrl: CHANNEL_URL,
    motif: '1111',
  },
  {
    id: 'vid-snakes',
    title: 'Dreaming of Snakes: Transformation, Psychology & Cultural Roots',
    topic: 'Dream Meanings',
    duration: '14:15',
    summary:
      'Moving beyond fear-based folklore to explore shedding skin, emotional boundaries, and how threat-simulation shapes vivid dreams.',
    youtubeId: '',
    youtubeUrl: CHANNEL_URL,
    motif: 'Shed',
  },
  {
    id: 'vid-2027',
    title: 'Your 2027 Personal Year Forecast: Navigating the 9-Year Cycle',
    topic: 'Spiritual Awakening',
    duration: '18:05',
    summary:
      'Step-by-step guidance for calculating your 2027 Personal Year and pacing projects, boundaries, and rest with the season ahead.',
    youtubeId: '',
    youtubeUrl: CHANNEL_URL,
    motif: '2027',
  },
  {
    id: 'vid-teeth',
    title: 'Teeth Falling Out Dreams: Vulnerability, Stress & Expression',
    topic: 'Dream Meanings',
    duration: '10:22',
    summary:
      'Why this classic recurring dream surfaces during transitions—and practical morning reflection prompts to decode its tone.',
    youtubeId: '',
    youtubeUrl: CHANNEL_URL,
    motif: 'Voice',
  },
  {
    id: 'vid-444',
    title: '444, 555 & 999: Reading Sequences as Chapters of Growth',
    topic: 'Angel Numbers',
    duration: '15:50',
    summary:
      'How foundation (444), conscious adaptation (555), and graceful completion (999) map onto real personal seasons.',
    youtubeId: '',
    youtubeUrl: CHANNEL_URL,
    motif: '4·5·9',
  },
  {
    id: 'vid-water',
    title: 'Water & Ocean Dreams: Decoding Emotional Weather',
    topic: 'Dream Meanings',
    duration: '11:34',
    summary:
      'Calm lakes, swelling tides, and rising floods—what clarity and movement reveal about unprocessed emotional stress.',
    youtubeId: '',
    youtubeUrl: CHANNEL_URL,
    motif: 'Tide',
  },
  {
    id: 'vid-signs',
    title: 'Intuition vs. Anxiety: Discerning Calm Knowing from Noise',
    topic: 'Spiritual Awakening',
    duration: '13:18',
    summary:
      'Practical nervous-system and journaling cues separating grounded pattern recognition from urgent overthinking.',
    youtubeId: '',
    youtubeUrl: CHANNEL_URL,
    motif: 'Still',
  },
  {
    id: 'vid-flying',
    title: 'Flying & Falling Dreams Explained Without Clichés',
    topic: 'Dream Meanings',
    duration: '09:48',
    summary:
      'What altitude, sensory control, and waking transitions tell us about confidence, overload, and letting go.',
    youtubeId: '',
    youtubeUrl: CHANNEL_URL,
    motif: 'Rise',
  },
  {
    id: 'vid-ex',
    title: 'Dreaming of an Ex-Partner: Memory, Patterns & Closure',
    topic: 'Dream Meanings',
    duration: '12:06',
    summary:
      'Why familiar figures resurface years later during REM sleep—and how to extract the quiet emotional lesson cleanly.',
    youtubeId: '',
    youtubeUrl: CHANNEL_URL,
    motif: 'Echo',
  },
];

export const getVideoById = (id: string): VideoEntry | undefined =>
  VIDEOS.find((v) => v.id === id);
