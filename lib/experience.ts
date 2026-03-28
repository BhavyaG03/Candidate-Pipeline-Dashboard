import type { ExperienceBand } from "@/types"

export function yearsToExperienceBand(years: number): ExperienceBand {
  if (years <= 2) return "0-2"
  if (years <= 5) return "2-5"
  return "5+"
}

export const EXPERIENCE_BAND_LABEL: Record<ExperienceBand, string> = {
  "0-2": "0–2 yrs",
  "2-5": "2–5 yrs",
  "5+": "5+ yrs",
}
