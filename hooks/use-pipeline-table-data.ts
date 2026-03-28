import { useMemo } from "react"

import { PIPELINE_STAGES } from "@/data/mock-pipeline"
import { yearsToExperienceBand } from "@/lib/experience"
import type { Candidate, ExperienceBand, PipelineStage } from "@/types"

import type { SortColumn } from "@/stores/usePipelineStore"

const stageOrder = new Map(
  PIPELINE_STAGES.map((s, i) => [s.id, i] as const)
)

function compare(
  a: Candidate,
  b: Candidate,
  col: SortColumn,
  dir: "asc" | "desc"
): number {
  const sign = dir === "asc" ? 1 : -1
  switch (col) {
    case "name":
      return sign * a.name.localeCompare(b.name)
    case "role":
      return sign * a.currentRole.localeCompare(b.currentRole)
    case "experience":
      return sign * (a.experienceYears - b.experienceYears)
    case "score":
      return sign * (a.matchScore - b.matchScore)
    case "stage":
      return (
        sign *
        ((stageOrder.get(a.stage) ?? 0) - (stageOrder.get(b.stage) ?? 0))
      )
    case "activity":
      return (
        sign *
        (new Date(a.lastActivityAt).getTime() -
          new Date(b.lastActivityAt).getTime())
      )
    default:
      return 0
  }
}

export function filterCandidates(
  candidates: Candidate[],
  searchQuery: string,
  stageFilter: PipelineStage[],
  experienceFilter: ExperienceBand[],
  scoreRange: [number, number]
): Candidate[] {
  const q = searchQuery.trim().toLowerCase()
  return candidates.filter((c) => {
    if (q) {
      const blob = `${c.name} ${c.currentRole} ${c.currentCompany}`.toLowerCase()
      if (!blob.includes(q)) return false
    }
    if (stageFilter.length && !stageFilter.includes(c.stage)) return false
    if (experienceFilter.length) {
      const band = yearsToExperienceBand(c.experienceYears)
      if (!experienceFilter.includes(band)) return false
    }
    if (c.matchScore < scoreRange[0] || c.matchScore > scoreRange[1])
      return false
    return true
  })
}

export function usePipelineTableRows(
  candidates: Candidate[],
  searchQuery: string,
  stageFilter: PipelineStage[],
  experienceFilter: ExperienceBand[],
  scoreRange: [number, number],
  sortColumn: SortColumn,
  sortDirection: "asc" | "desc"
): Candidate[] {
  return useMemo(() => {
    const filtered = filterCandidates(
      candidates,
      searchQuery,
      stageFilter,
      experienceFilter,
      scoreRange
    )
    const sorted = [...filtered].sort((a, b) =>
      compare(a, b, sortColumn, sortDirection)
    )
    return sorted
  }, [
    candidates,
    searchQuery,
    stageFilter,
    experienceFilter,
    scoreRange,
    sortColumn,
    sortDirection,
  ])
}
