"use client"

import type { Candidate, PipelineStage } from "@/types"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

import { ScoreBadge } from "./score-badge"

const stageHoverBorder: Record<PipelineStage, string> = {
  applied: "hover:border-l-blue-400",
  shortlisted: "hover:border-l-violet-400",
  interview: "hover:border-l-amber-400",
  offered: "hover:border-l-indigo-400",
  hired: "hover:border-l-emerald-400",
}

export function CandidateCard({
  candidate,
  onOpen,
  className,
}: {
  candidate: Candidate
  onOpen: (id: string) => void
  className?: string
}) {
  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={() => onOpen(candidate.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onOpen(candidate.id)
        }
      }}
      className={cn(
        "flex cursor-pointer flex-col gap-2 rounded-2xl border border-white/70 bg-white p-5 shadow-sm ring-0 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg",
        "border-l-4 border-l-transparent",
        stageHoverBorder[candidate.stage],
        className
      )}
    >
      <p className="text-sm font-semibold text-gray-900">{candidate.name}</p>
      <p className="text-[11px] text-gray-500">
        {candidate.currentRole} · {candidate.currentCompany}
      </p>
      <div className="flex items-center justify-between gap-2">
        <ScoreBadge score={candidate.matchScore} />
        <span className="truncate text-[11px] text-gray-500">
          {candidate.lastActivity}
        </span>
      </div>
    </Card>
  )
}
