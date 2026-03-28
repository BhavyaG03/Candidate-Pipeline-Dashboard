"use client"

import * as React from "react"
import { CalendarPlus, Trash2 } from "lucide-react"

import { PIPELINE_STAGES } from "@/data/mock-pipeline"
import { stageLabel } from "@/lib/stage-label"
import type { Candidate, PipelineStage } from "@/types"
import { usePipelineStore } from "@/stores/usePipelineStore"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"

import { ScoreBadge } from "./score-badge"

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase()
}

function statusBadge(status: Candidate["interviewTimeline"][number]["status"]) {
  switch (status) {
    case "completed":
      return (
        <Badge variant="secondary" className="text-xs">
          Done
        </Badge>
      )
    case "scheduled":
      return (
        <Badge className="bg-primary/15 text-xs text-primary">
          Scheduled
        </Badge>
      )
    default:
      return (
        <Badge variant="outline" className="text-xs">
          Cancelled
        </Badge>
      )
  }
}

export function CandidateDrawer() {
  const candidates = usePipelineStore((s) => s.candidates)
  const drawerOpen = usePipelineStore((s) => s.drawerOpen)
  const selectedId = usePipelineStore((s) => s.selectedCandidateId)
  const closeDrawer = usePipelineStore((s) => s.closeDrawer)
  const setStage = usePipelineStore((s) => s.setCandidateStage)
  const updateNotes = usePipelineStore((s) => s.updateCandidateNotes)
  const addInterview = usePipelineStore((s) => s.addInterviewEvent)
  const removeCandidate = usePipelineStore((s) => s.removeCandidate)

  const candidate = candidates.find((c) => c.id === selectedId)
  const [notes, setNotes] = React.useState(candidate?.notes ?? "")

  React.useEffect(() => {
    setNotes(candidate?.notes ?? "")
  }, [candidate?.id, candidate?.notes])

  if (!candidate) {
    return (
      <Sheet open={drawerOpen} onOpenChange={(o) => !o && closeDrawer()}>
        <SheetContent side="right" className="w-full sm:max-w-lg" showCloseButton>
          <SheetHeader>
            <SheetTitle>Candidate</SheetTitle>
            <SheetDescription>Select a candidate to view details.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    )
  }

  const onSchedule = () => {
    const d = new Date()
    d.setDate(d.getDate() + 3)
    d.setHours(14, 0, 0, 0)
    addInterview(candidate.id, {
      id: `ev-${Date.now()}`,
      title: "Interview — Hiring loop",
      date: d.toISOString(),
      status: "scheduled",
    })
  }

  const onReject = () => {
    if (
      typeof window !== "undefined" &&
      window.confirm(`Reject ${candidate.name} for this role?`)
    ) {
      removeCandidate(candidate.id)
    }
  }

  return (
    <Sheet open={drawerOpen} onOpenChange={(o) => !o && closeDrawer()}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-lg"
        showCloseButton
      >
        <SheetHeader className="border-b p-4 text-left">
          <div className="flex items-start gap-3">
            <Avatar className="size-12 rounded-lg">
              <AvatarImage src={candidate.avatarUrl} alt="" />
              <AvatarFallback className="rounded-lg text-sm">
                {initials(candidate.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 space-y-1">
              <SheetTitle className="text-lg leading-tight">
                {candidate.name}
              </SheetTitle>
              <SheetDescription className="line-clamp-2">
                {candidate.currentRole} · {candidate.currentCompany}
              </SheetDescription>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <ScoreBadge score={candidate.matchScore} />
                <Badge variant="outline" className="text-xs font-normal">
                  {stageLabel(candidate.stage)}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {candidate.experienceYears} yrs exp.
                </span>
              </div>
            </div>
          </div>
        </SheetHeader>

        <ScrollArea className="flex-1">
          <div className="space-y-6 p-4">
            <section>
              <h3 className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Skills
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {candidate.skills.map((s) => (
                  <Badge key={s} variant="secondary" className="font-normal">
                    {s}
                  </Badge>
                ))}
              </div>
            </section>

            <section>
              <h3 className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Interview timeline
              </h3>
              <ul className="space-y-2">
                {candidate.interviewTimeline.length === 0 && (
                  <li className="text-sm text-muted-foreground">
                    No interviews logged yet.
                  </li>
                )}
                {[...candidate.interviewTimeline]
                  .sort(
                    (a, b) =>
                      new Date(b.date).getTime() - new Date(a.date).getTime()
                  )
                  .map((ev) => (
                    <li
                      key={ev.id}
                      className="flex items-start justify-between gap-2 rounded-lg border bg-card/50 px-3 py-2"
                    >
                      <div>
                        <p className="text-sm font-medium">{ev.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(ev.date).toLocaleString(undefined, {
                            dateStyle: "medium",
                            timeStyle: "short",
                          })}
                        </p>
                      </div>
                      {statusBadge(ev.status)}
                    </li>
                  ))}
              </ul>
            </section>

            <section>
              <h3 className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Notes
              </h3>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                onBlur={() => updateNotes(candidate.id, notes)}
                placeholder="Add recruiter or hiring-manager notes…"
                className="min-h-[100px] resize-y"
              />
            </section>
          </div>
        </ScrollArea>

        <div className="border-t p-4">
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            Move stage
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <Select
              value={candidate.stage}
              onValueChange={(v) =>
                setStage(candidate.id, v as PipelineStage)
              }
            >
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Move stage" />
              </SelectTrigger>
              <SelectContent>
                {PIPELINE_STAGES.map(({ id, label }) => (
                  <SelectItem key={id} value={id}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              type="button"
              variant="secondary"
              className="gap-2 sm:flex-1"
              onClick={onSchedule}
            >
              <CalendarPlus className="size-4" />
              Schedule interview
            </Button>
            <Button
              type="button"
              variant="destructive"
              className="gap-2"
              onClick={onReject}
            >
              <Trash2 className="size-4" />
              Reject
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
