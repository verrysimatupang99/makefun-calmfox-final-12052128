import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

type JudgeScores = {
  betrayal: number;
  laugh: number;
  specificity: number;
  economy: number;
  surprise: number;
};

type Candidate = {
  id: string;
  line: string;
  scores: JudgeScores;
};

const candidates: Candidate[] = [
  {
    id: 'venmo-fry-tax',
    line: 'I paid my little brother the 4-cent fry tax. Venmo told all 312 of my friends.',
    scores: { betrayal: 9.4, laugh: 9.2, specificity: 9.9, economy: 9.8, surprise: 9.7 },
  },
  {
    id: 'linkedin-excel-skill',
    line: 'LinkedIn ignored me for six years, then told my boss I added one skill: Excel.',
    scores: { betrayal: 9.5, laugh: 8.8, specificity: 9.3, economy: 9.5, surprise: 9.4 },
  },
  {
    id: 'linkedin-four-seconds',
    line: "I opened my ex's LinkedIn for 4 seconds at 2:13 AM. LinkedIn told her at 2:14.",
    scores: { betrayal: 9.4, laugh: 8.9, specificity: 9.6, economy: 9.8, surprise: 8.8 },
  },
  {
    id: 'slack-green-dot',
    line: "I typed 'sorry, just seeing this.' Slack's green dot had been on for 42 minutes.",
    scores: { betrayal: 8.9, laugh: 8.5, specificity: 9.2, economy: 9.4, surprise: 9.3 },
  },
  {
    id: 'maps-twelve-seconds',
    line: 'Google Maps saved me 12 seconds by making me turn left across six lanes of traffic.',
    scores: { betrayal: 9.0, laugh: 8.4, specificity: 9.6, economy: 9.7, surprise: 9.2 },
  },
  {
    id: 'watch-fifty-nine-seconds',
    line: 'I stood for 59 seconds. My Apple Watch counted none and told me to stand.',
    scores: { betrayal: 9.2, laugh: 8.0, specificity: 9.4, economy: 9.8, surprise: 8.0 },
  },
  {
    id: 'chrome-one-form',
    line: 'Chrome restored 83 tabs after the crash, then carefully forgot the one-hour form.',
    scores: { betrayal: 9.0, laugh: 8.1, specificity: 9.4, economy: 9.5, surprise: 7.8 },
  },
  {
    id: 'strava-eleven-seconds',
    line: 'I tapped record for 11 seconds by accident; Strava posted the workout to 83 followers.',
    scores: { betrayal: 8.8, laugh: 8.2, specificity: 9.5, economy: 9.5, surprise: 9.1 },
  },
  {
    id: 'weather-springfields',
    line: 'I denied the weather app location access once; now it makes me choose among 34 Springfields every morning.',
    scores: { betrayal: 8.7, laugh: 8.1, specificity: 9.3, economy: 9.2, surprise: 9.3 },
  },
  {
    id: 'spotify-the-baby',
    line: "I played one lullaby for my niece; Spotify now thinks I'm the baby.",
    scores: { betrayal: 8.4, laugh: 9.0, specificity: 9.0, economy: 9.8, surprise: 8.0 },
  },
];

function briefScore({ betrayal, laugh, specificity, economy, surprise }: JudgeScores): number {
  return betrayal * 5 + laugh * 4 + specificity * 3 + economy * 2 + surprise;
}

function selectLine(): string {
  return candidates.reduce((best, candidate) =>
    briefScore(candidate.scores) > briefScore(best.scores) ? candidate : best,
  ).line;
}

function assertValidEntry(line: string): void {
  const characterCount = [...line].length;
  const byteCount = new TextEncoder().encode(line).length;
  if (characterCount < 1 || characterCount > 140 || byteCount < 1 || !line.trim()) {
    throw new Error(`invalid entry: ${characterCount} characters, ${byteCount} bytes`);
  }
}

const entry = selectLine();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

assertValidEntry(entry);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
