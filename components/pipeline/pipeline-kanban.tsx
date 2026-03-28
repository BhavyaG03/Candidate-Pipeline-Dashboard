"use client"

import { useMemo } from "react"

import { PIPELINE_STAGES } from "@/data/mock-pipeline"
import { filterCandidates } from "@/hooks/use-pipeline-table-data"
import type { Candidate, PipelineStage } from "@/types"
import { usePipelineStore } from "@/stores/usePipelineStore"

import { StageColumn } from "./stage-column"

function groupByStage(
  list: Candidate[]
): Record<PipelineStage, Candidate[]> {
  const initial: Record<PipelineStage, Candidate[]> = {
    applied: [],
    shortlisted: [],
    interview: [],
    offered: [],
    hired: [],
  }
  for (const c of list) {
    initial[c.stage].push(c)
  }
  for (const k of Object.keys(initial) as PipelineStage[]) {
    initial[k].sort(
      (a, b) =>
        new Date(b.lastActivityAt).getTime() -
        new Date(a.lastActivityAt).getTime()
    )
  }
  return initial
}

export function PipelineKanban() {
  const candidates = usePipelineStore((s) => s.candidates)
  const searchQuery = usePipelineStore((s) => s.searchQuery)
  const stageFilter = usePipelineStore((s) => s.stageFilter)
  const experienceFilter = usePipelineStore((s) => s.experienceFilter)
  const scoreRange = usePipelineStore((s) => s.scoreRange)
  const openDrawer = usePipelineStore((s) => s.openDrawer)

  const filtered = useMemo(
    () =>
      filterCandidates(
        candidates,
        searchQuery,
        stageFilter,
        experienceFilter,
        scoreRange
      ),
    [candidates, searchQuery, stageFilter, experienceFilter, scoreRange]
  )

  const grouped = useMemo(() => groupByStage(filtered), [filtered])

  return (
    <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0">
      {PIPELINE_STAGES.map(({ id, label }) => (
        <StageColumn
          key={id}
          stage={id}
          label={label}
          candidates={grouped[id]}
          onOpenCandidate={openDrawer}
        />
      ))}
    </div>
  )
}
