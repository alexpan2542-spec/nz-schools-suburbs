import { DWELLING_LABELS } from "../constants/rent";
import type { Bedrooms } from "../types/rent";

/** "house" -> "House"; an unknown type is shown as it is */
export function dwellingLabel(dwellingType: string): string {
  return DWELLING_LABELS[dwellingType] ?? dwellingType;
}

/** "1" -> "1 bedroom"; "3" -> "3 bedrooms"; "5+" -> "5+ bedrooms"; "all" -> "All sizes" */
export function bedroomsLabel(bedrooms: Bedrooms): string {
  if (bedrooms === "all") return "All sizes";
  return bedrooms === "1" ? "1 bedroom" : `${bedrooms} bedrooms`;
}

/** "2026-07-01" -> "Jul 2026": the quarter's first month */
export function quarterLabel(quarter: string): string {
  return new Date(quarter).toLocaleDateString("en-NZ", {
    month: "short",
    year: "numeric",
  });
}
