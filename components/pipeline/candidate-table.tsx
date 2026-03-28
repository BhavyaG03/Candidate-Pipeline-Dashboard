"use client"

import * as React from "react"
import { ArrowDown, ArrowUp, ChevronsUpDown, MoreHorizontal } from "lucide-react"

import { stageLabel } from "@/lib/stage-label"
import { usePipelineTableRows } from "@/hooks/use-pipeline-table-data"
import type { SortColumn } from "@/stores/usePipelineStore"
import { usePipelineStore } from "@/stores/usePipelineStore"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

import { ScoreBadge } from "./score-badge"

const PAGE_SIZE = 7

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase()
}

function SortHeader({
  label,
  column,
  className,
}: {
  label: string
  column: SortColumn
  className?: string
}) {
  const sortColumn = usePipelineStore((s) => s.sortColumn)
  const sortDirection = usePipelineStore((s) => s.sortDirection)
  const setSort = usePipelineStore((s) => s.setSort)
  const active = sortColumn === column

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className={cn("-ml-2.5 h-8 gap-1 px-2 font-medium", className)}
      onClick={() => setSort(column)}
    >
      {label}
      {!active && <ChevronsUpDown className="size-3.5 opacity-50" />}
      {active && sortDirection === "asc" && <ArrowUp className="size-3.5" />}
      {active && sortDirection === "desc" && <ArrowDown className="size-3.5" />}
    </Button>
  )
}

export function CandidateTable() {
  const candidates = usePipelineStore((s) => s.candidates)
  const searchQuery = usePipelineStore((s) => s.searchQuery)
  const stageFilter = usePipelineStore((s) => s.stageFilter)
  const experienceFilter = usePipelineStore((s) => s.experienceFilter)
  const scoreRange = usePipelineStore((s) => s.scoreRange)
  const sortColumn = usePipelineStore((s) => s.sortColumn)
  const sortDirection = usePipelineStore((s) => s.sortDirection)
  const openDrawer = usePipelineStore((s) => s.openDrawer)
  const removeCandidate = usePipelineStore((s) => s.removeCandidate)

  const rows = usePipelineTableRows(
    candidates,
    searchQuery,
    stageFilter,
    experienceFilter,
    scoreRange,
    sortColumn,
    sortDirection
  )

  const [page, setPage] = React.useState(1)

  React.useEffect(() => {
    setPage(1)
  }, [searchQuery, stageFilter, experienceFilter, scoreRange])

  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageRows = rows.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  )

  return (
    <div className="space-y-3">
      <div className="max-h-[min(65vh,560px)] overflow-auto rounded-2xl border border-indigo-100/80 bg-white/80 shadow-sm backdrop-blur-sm">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent [&_th]:bg-white/90">
              <TableHead className="sticky top-0 z-10 border-b bg-white/90">
                <SortHeader label="Name" column="name" />
              </TableHead>
              <TableHead className="sticky top-0 z-10 hidden border-b bg-white/90 md:table-cell">
                <SortHeader label="Current role" column="role" />
              </TableHead>
              <TableHead className="sticky top-0 z-10 border-b bg-white/90">
                <SortHeader label="Exp." column="experience" />
              </TableHead>
              <TableHead className="sticky top-0 z-10 border-b bg-white/90">
                <SortHeader label="Match" column="score" />
              </TableHead>
              <TableHead className="sticky top-0 z-10 hidden border-b bg-white/90 sm:table-cell">
                <SortHeader label="Stage" column="stage" />
              </TableHead>
              <TableHead className="sticky top-0 z-10 hidden border-b bg-white/90 lg:table-cell">
                <SortHeader label="Last activity" column="activity" />
              </TableHead>
              <TableHead className="sticky top-0 z-10 w-12 border-b bg-white/90 text-right" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageRows.map((c) => (
              <TableRow
                key={c.id}
                className="cursor-pointer"
                onClick={() => openDrawer(c.id)}
              >
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar className="size-8 rounded-md">
                      <AvatarImage src={c.avatarUrl} alt="" />
                      <AvatarFallback className="rounded-md text-xs">
                        {initials(c.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{c.name}</span>
                  </div>
                </TableCell>
                <TableCell className="hidden max-w-[220px] truncate text-[11px] text-muted-foreground md:table-cell">
                  {c.currentRole}
                </TableCell>
                <TableCell className="tabular-nums">
                  {c.experienceYears} yrs
                </TableCell>
                <TableCell>
                  <ScoreBadge score={c.matchScore} />
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  {stageLabel(c.stage)}
                </TableCell>
                <TableCell className="hidden max-w-[200px] truncate text-[11px] text-muted-foreground lg:table-cell">
                  {c.lastActivity}
                </TableCell>
                <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          className="text-muted-foreground"
                          aria-label="Actions"
                        />
                      }
                    >
                      <MoreHorizontal className="size-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => openDrawer(c.id)}>
                        View profile
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        variant="destructive"
                        onClick={() => removeCandidate(c.id)}
                      >
                        Reject
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 text-[11px] text-muted-foreground sm:flex-row">
        <p>
          Showing{" "}
          <span className="font-medium text-foreground">
            {rows.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
            {Math.min(safePage * PAGE_SIZE, rows.length)}
          </span>{" "}
          of <span className="font-medium text-foreground">{rows.length}</span>
        </p>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          <span className="tabular-nums">
            Page {safePage} / {totalPages}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
