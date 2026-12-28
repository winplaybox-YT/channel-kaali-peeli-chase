/**
 * Kaali Peeli Chase channel config, ported from the "kaali-peeli-chase" entry of Winplaybox/Remotion channels/channels.ts.
 * Published posts depend on these exact strings: tests/parity.test.ts checks posts 1-60 against the live repo.
 */
import { ASK_META, buildSchedule, kaaliPeeliForDay, kaaliPeeliVoiceLines, type TrackVehicle } from "@winplaybox/style-neon-arcade";
import { lookFor } from "./looks";
import { parseNumber, type Quiz } from "./quiz";
import { dateOfPost, SLOTS, START_DATE } from "./schedule";

export const CHANNEL = {
  id: "kaali-peeli-chase",
  name: "Kaali Peeli Chase",
  composition: "KaaliPeeliChase",
  startDate: START_DATE,
  slots: SLOTS,
  youtubeHandle: "@KaaliPeeliChase",
  youtubeTokenSecret: "YT_TOKEN_KAALI_PEELI_CHASE",
  metaSecretPrefix: "META_KPC",
  pinterestSecretPrefix: "PINTEREST_KPC",
  answerInNextFrom: 4,
} as const;

const PUZZLE_TAGS = ["puzzle", "brain teaser", "brain test", "odd one out", "iq test", "focus test", "shorts"];

export interface PostMeta {
  title: string; description: string; tags: string[]; caption: string; language: string; categoryId: string;
  /** Long videos: the slice of the video that becomes the Instagram / Facebook teaser. */
  teaser?: { start: number; length: number; banner: string };
}

/** Render props for post n, with its channel look. */
export function resolve(n: number): TrackVehicle {
  const p = kaaliPeeliForDay(n);
  const style = lookFor(n, dateOfPost(n));
  return style ? { ...p, style } : p;
}

/** 1-based slot number where the taxi ends up. */
const answerNumber = (n: number) => buildSchedule(kaaliPeeliForDay(n)).answerSlot + 1;

export const voice = (n: number) => kaaliPeeliVoiceLines(kaaliPeeliForDay(n), answerNumber(n));

export const quiz: Quiz = {
  key: (n) => [answerNumber(n)],
  parse: (t) => parseNumber(t, 16),
  label: ([v]) => `#${v}`,
  how: "Number likho, jaise: #7",
};

export function answer(n: number): string {
  return `✅ JAWAB: #${answerNumber(n)}\nAapne pakda? Reply mein batao 👇\nKal naya level — follow karo, sabse pehle khelo! 🎮`;
}

export function meta(n: number): PostMeta {
  const p = kaaliPeeliForDay(n);
  const ask = n >= CHANNEL.answerInNextFrom;
  return {
    title: `${p.label.charAt(0)}${p.label.slice(1).toLowerCase()} kahan hai? 🚕 Level ${n} | Nazar rakho! #shorts`,
    description: ask
      ? `${p.label} pe nazar rakho — sab shuffle honge!\nLevel ${n} · number batao\n${ASK_META.description}\n\nRoz naya level — subscribe @KaaliPeeliChase\n#puzzle #trackthecar #shellgame #brainteaser #shorts`
      : `${p.label} pe nazar rakho — sab shuffle honge!\nLevel ${n} · jawab end mein. Reveal se pehle number comment karo 👇\n\nRoz naya level — subscribe @KaaliPeeliChase\n#puzzle #trackthecar #shellgame #brainteaser #shorts`,
    tags: [...PUZZLE_TAGS, "track the car", "shell game", "follow the taxi", "eye test", p.vehicle],
    caption: ask ? `Level ${n}: ${p.label.toLowerCase()} kahan hai?\n${ASK_META.caption}\n#puzzle #trackthecar #brainteaser #reels` : `Level ${n}: ${p.label.toLowerCase()} kahan hai? Number comment karo 👇\n#puzzle #trackthecar #brainteaser #reels`,
    language: "hi",
    categoryId: "20",
  };
}
