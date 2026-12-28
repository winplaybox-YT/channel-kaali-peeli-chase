/** Reads a viewer's taxi-number guess from a comment. Copied from Winplaybox/Remotion channels/quiz.ts. */
export interface Quiz {
  key: (n: number) => number[];
  parse: (text: string) => number[] | "partial" | null;
  label: (key: number[]) => string;
  /** How to write an answer, e.g. "#7". */
  how: string;
}

const clean = (t: string) => t.toLowerCase().replace(/https?:\/\/\S+/g, " ").replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d)));
const ints = (t: string) => [...t.matchAll(/(?<![\d])(\d{1,2})(?![\d])/g)].map((m) => Number(m[1]));

/** "#7", "number 7", "taxi 7" or the first number in the comment -> [7]. */
export function parseNumber(text: string, max = 12): number[] | null {
  const t = clean(text);
  const m = /#\s*(\d{1,2})\b/.exec(t) ?? /\b(?:no|num|number|nmbr|taxi|car|gaadi)\.?\s*[:#.\-=]?\s*(\d{1,2})\b/.exec(t);
  const v = m ? Number(m[1]) : ints(t)[0];
  return v !== undefined && v >= 1 && v <= max ? [v] : null;
}
