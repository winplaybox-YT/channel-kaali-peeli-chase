/**
 * Kaali Peeli Chase Championship (long video), ported from the "kpc-championship" entry of Winplaybox/Remotion
 * channels/channels.ts. Same YouTube channel as Kaali Peeli Chase. tests/parity.test.ts checks episodes 1-60.
 */
import { championshipForEpisode, marathonChapters, marathonVoiceLines, type Marathon } from "@winplaybox/style-neon-arcade";
import type { PostMeta } from "./channel";
import { CALENDARS } from "./schedule";

export const CHAMPIONSHIP = {
  id: "kpc-championship",
  name: "Kaali Peeli Chase Championship",
  composition: "KpcChampionship",
  startDate: CALENDARS["kpc-championship"].startDate,
  slots: CALENDARS["kpc-championship"].slots,
} as const;

export const resolve = (n: number): Marathon => championshipForEpisode(n);

export const voice = (n: number) => marathonVoiceLines(championshipForEpisode(n));

export function meta(n: number): PostMeta {
  const m = championshipForEpisode(n);
  return {
    title: `20 Rounds + Bonus 🚕 Kitne track kar paoge? | Kaali Peeli Championship #${n} (Hindi)`,
    description: [
      "Taxi, auto, bus pe nazar rakho 👀 har sahi jawab = +1 point. Round 1-15 ka jawab turant, EXPERT rounds ka jawab video ke END mein, aur BONUS round ka jawab AGLE episode mein!",
      m.prevBonus ? `Pichhle episode ke bonus ka jawab: ${m.prevBonus}` : "",
      "", "⏱️ Chapters", marathonChapters(m), "",
      `Comment mein apna score likho 👇 ${m.ranks[0]!.min}+ = TOP 1% 🏆`,
      "Roz naye levels (Shorts) + har Tue/Thu/Sat Championship — subscribe @KaaliPeeliChase",
      "#puzzle #trackthecar #shellgame #brainteaser #eyetest #puzzlegame"
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n"),
    tags: ["puzzle", "track the car", "shell game", "brain teaser", "eye test", "focus test", "hindi puzzle", "kaali peeli", "taxi game", "20 rounds"],
    caption: `Kaali Peeli Championship #${n}: 20 rounds + bonus 🚕 Kitne track kar paoge?\nPehle 2 rounds yahan — baaki 18 + BONUS YouTube pe!\n#puzzle #trackthecar #brainteaser #reels`,
    teaser: { start: m.hookSeconds, length: m.levels.slice(0, 2).reduce((a, l) => a + l.levelCard + l.play + l.reveal, 0), banner: "Baaki 18 rounds YouTube pe" },
    language: "hi",
    categoryId: "20",
  };
}
