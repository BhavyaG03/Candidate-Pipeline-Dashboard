"use client"

import type { Candidate, PipelineStage } from "@/types"

import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

import { CandidateCard } from "./candidate-card"

const columnTint: Record<PipelineStage, string> = {
  applied:
    "border border-blue-400/30 border-l-4 border-l-blue-400 bg-blue-50",
  shortlisted:
    "border border-violet-400/30 border-l-4 border-l-violet-400 bg-violet-50",
  interview:
    "border border-amber-400/30 border-l-4 border-l-amber-400 bg-amber-50",
  offered:
    "border border-indigo-400/30 border-l-4 border-l-indigo-400 bg-indigo-50",
  hired:
    "border border-emerald-400/30 border-l-4 border-l-emerald-400 bg-emerald-50",
}

const countBadge: Record<PipelineStage, string> = {
  applied: "bg-blue-100 text-blue-700",
  shortlisted: "bg-violet-100 text-violet-700",
  interview: "bg-amber-100 text-amber-700",
  offered: "bg-indigo-100 text-indigo-700",
  hired: "bg-emerald-100 text-emerald-700",
}

export function StageColumn({
  stage,
  label,
  candidates,
  onOpenCandidate,
  className,
}: {
  stage: PipelineStage
  label: string
  candidates: Candidate[]
  onOpenCandidate: (id: string) => void
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex w-[min(100%,280px)] shrink-0 flex-col rounded-2xl",
        columnTint[stage],
        className
      )}
      data-stage={stage}
    >
      <div className="flex items-center justify-between border-b border-indigo-100/80 bg-white/70 px-4 py-2.5 backdrop-blur-sm">
        <span className="text-sm font-medium text-gray-800">{label}</span>
        <span
          className={cn(
            "rounded-md px-2 py-0.5 text-xs font-medium tabular-nums",
            countBadge[stage]
          )}
        >
          {candidates.length}
        </span>
      </div>
      <ScrollArea className="h-[min(62vh,560px)]">
        <div className="flex flex-col gap-3 p-4">
          {candidates.map((c) => (
            <CandidateCard
              key={c.id}
              candidate={c}
              onOpen={onOpenCandidate}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
