/**
 * MoE authority -> a word new families understand (same words as the search tags).
 * "State" schools are NZ's free public schools; "State : Integrated" ones are
 * public too, but have a special (often religious) character.
 */
export function authorityLabel(authority: string | null): string | null {
  if (authority === null) return null;
  if (authority === "State") return "Public (state)";
  if (authority.startsWith("State : Integrated")) return "State-integrated";
  if (authority.startsWith("Private")) return "Private";
  if (authority === "Charter School") return "Charter";
  return authority;
}

/**
 * A website link that works: MoE sometimes leaves out "http://", and without
 * it the browser would treat the link as a path on our own site.
 */
export function websiteHref(website: string): string {
  return /^https?:\/\//i.test(website) ? website : `https://${website}`;
}
