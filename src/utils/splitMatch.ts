import { foldText } from "./filterSearchIndex";

/**
 * Split a name into [before, match, after], to show the matched part in bold.
 *   splitMatch("Te Kōpuku High", "kopu") -> ["Te ", "Kōpu", "ku High"]
 *
 * The search compares *folded* text (no macrons), but we must cut the *original*
 * name, so "kopu" highlights "Kōpu" with its macron. We fold the name one
 * character at a time and remember, for each folded character, which original
 * character it came from.
 */
export function splitMatch(
  name: string,
  query: string,
): [string, string, string] {
  const q = foldText(query.trim());
  if (q === "") return [name, "", ""];

  let folded = "";
  const origin: number[] = []; // origin[i] = index in `name` of folded character i
  for (let i = 0; i < name.length; i++) {
    const f = foldText(name[i]);
    for (let k = 0; k < f.length; k++) origin.push(i);
    folded += f;
  }

  const at = folded.indexOf(q);
  if (at < 0) return [name, "", ""];

  const start = origin[at];
  const endFolded = at + q.length;
  const end = endFolded < origin.length ? origin[endFolded] : name.length;
  return [name.slice(0, start), name.slice(start, end), name.slice(end)];
}
