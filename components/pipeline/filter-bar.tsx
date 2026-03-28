"use client"

import * as React from "react"
import { ChevronDown, Search } from "lucide-react"

import { PIPELINE_STAGES } from "@/data/mock-pipeline"
import { EXPERIENCE_BAND_LABEL } from "@/lib/experience"
import type { ExperienceBand, PipelineStage } from "@/types"
import { useDebouncedValue } from "@/hooks/use-debounce"
import { usePipelineStore } from "@/stores/usePipelineStore"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

const EXPERIENCE_OPTIONS: ExperienceBand[] = ["0-2", "2-5", "5+"]

function toggleStage(list: PipelineStage[], s: PipelineStage): PipelineStage[] {
  return list.includes(s) ? list.filter((x) => x !== s) : [...list, s]
}

function toggleBand(
  list: ExperienceBand[],
  b: ExperienceBand
): ExperienceBand[] {
  return list.includes(b) ? list.filter((x) => x !== b) : [...list, b]
}

export function FilterBar({ className }: { className?: string }) {
  const searchQuery = usePipelineStore((s) => s.searchQuery)
  const setSearchQuery = usePipelineStore((s) => s.setSearchQuery)
  const stageFilter = usePipelineStore((s) => s.stageFilter)
  const setStageFilter = usePipelineStore((s) => s.setStageFilter)
  const experienceFilter = usePipelineStore((s) => s.experienceFilter)
  const setExperienceFilter = usePipelineStore((s) => s.setExperienceFilter)
  const scoreRange = usePipelineStore((s) => s.scoreRange)
  const setScoreRange = usePipelineStore((s) => s.setScoreRange)
  const clearFilters = usePipelineStore((s) => s.clearFilters)

  const [localSearch, setLocalSearch] = React.useState(searchQuery)
  const debounced = useDebouncedValue(localSearch, 320)

  React.useEffect(() => {
    setSearchQuery(debounced)
  }, [debounced, setSearchQuery])

  /* React.useEffect(() => {
    if (searchQuery === "" && localSearch !== "") {
      setLocalSearch("")
    }
  }, [searchQuery, localSearch]) */

  const filtersActive =
    stageFilter.length > 0 ||
    experienceFilter.length > 0 ||
    scoreRange[0] > 0 ||
    scoreRange[1] < 100 ||
    searchQuery.length > 0

  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-2xl border border-white/50 bg-white/60 px-5 py-4 shadow-lg backdrop-blur-md sm:flex-row sm:flex-wrap sm:items-end",
        className
      )}
    >
      <div className="flex min-w-[200px] flex-1 flex-col gap-1">
        <Label
          htmlFor="pipeline-search"
          className="text-[11px] text-muted-foreground"
        >
          Search
        </Label>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="pipeline-search"
            placeholder="Name, role, company…"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="rounded-lg border border-indigo-200 px-4 py-2 pl-9 text-sm focus-visible:border-transparent focus-visible:ring-2 focus-visible:ring-indigo-400"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-[11px] text-muted-foreground">Stage</span>
        <Popover>
          <PopoverTrigger
            render={
              <Button
                type="button"
                variant="outline"
                className="w-full justify-between rounded-lg border border-indigo-200 px-3 py-2 text-sm sm:w-[180px]"
              />
            }
          >
            {stageFilter.length === 0
              ? "All stages"
              : `${stageFilter.length} selected`}
            <ChevronDown className="size-4 opacity-60" />
          </PopoverTrigger>
          <PopoverContent className="w-56 p-2" align="start">
            <div className="flex flex-col gap-1">
              {PIPELINE_STAGES.map(({ id, label }) => (
                <label
                  key={id}
                  className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 hover:bg-muted"
                >
                  <Checkbox
                    checked={stageFilter.includes(id)}
                    onCheckedChange={() =>
                      setStageFilter(toggleStage(stageFilter, id))
                    }
                  />
                  <span className="text-sm">{label}</span>
                </label>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-[11px] text-muted-foreground">Experience</span>
        <Popover>
          <PopoverTrigger
            render={
              <Button
                type="button"
                variant="outline"
                className="w-full justify-between rounded-lg border border-indigo-200 px-3 py-2 text-sm sm:w-[180px]"
              />
            }
          >
            {experienceFilter.length === 0
              ? "All levels"
              : `${experienceFilter.length} selected`}
            <ChevronDown className="size-4 opacity-60" />
          </PopoverTrigger>
          <PopoverContent className="w-56 p-2" align="start">
            <div className="flex flex-col gap-1">
              {EXPERIENCE_OPTIONS.map((b) => (
                <label
                  key={b}
                  className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 hover:bg-muted"
                >
                  <Checkbox
                    checked={experienceFilter.includes(b)}
                    onCheckedChange={() =>
                      setExperienceFilter(toggleBand(experienceFilter, b))
                    }
                  />
                  <span className="text-sm">{EXPERIENCE_BAND_LABEL[b]}</span>
                </label>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex min-w-[200px] flex-1 flex-col gap-1 sm:max-w-xs">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Match score</span>
          <span className="tabular-nums text-foreground">
            {scoreRange[0]} – {scoreRange[1]}
          </span>
        </div>
        <Slider
          value={scoreRange}
          onValueChange={(v) => {
            const arr = Array.isArray(v) ? v : [scoreRange[0], scoreRange[1]]
            setScoreRange([arr[0] ?? 0, arr[1] ?? 100])
          }}
          min={0}
          max={100}
          step={1}
        />
      </div>

      {filtersActive && (
        <Button type="button" variant="ghost" size="sm" onClick={clearFilters}>
          Clear filters
        </Button>
      )}
    </div>
  )
}
