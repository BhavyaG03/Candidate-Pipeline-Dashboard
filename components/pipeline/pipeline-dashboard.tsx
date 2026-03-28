"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"

import { MOCK_JOB } from "@/data/mock-pipeline"
import { filterCandidates } from "@/hooks/use-pipeline-table-data"
import { usePipelineStore } from "@/stores/usePipelineStore"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { CandidateDrawer } from "./candidate-drawer"
import { CandidateTable } from "./candidate-table"
import { DashboardHeader } from "./dashboard-header"
import { FilterBar } from "./filter-bar"
import { JobOverviewCard } from "./job-overview-card"
import { EmptyPipelineState, NoResultsState } from "./pipeline-empty-states"
import { PipelineKanban } from "./pipeline-kanban"
import { KanbanSkeleton, TableSkeleton } from "./pipeline-skeletons"

type TabValue = "board" | "table"

export function PipelineDashboard() {
  const searchParams = useSearchParams()
  const emptyDemo = searchParams.get("empty") === "1"
  const prefersTable = searchParams.get("view") === "candidates"

  const candidates = usePipelineStore((s) => s.candidates)
  const searchQuery = usePipelineStore((s) => s.searchQuery)
  const stageFilter = usePipelineStore((s) => s.stageFilter)
  const experienceFilter = usePipelineStore((s) => s.experienceFilter)
  const scoreRange = usePipelineStore((s) => s.scoreRange)
  const seedEmptyPipeline = usePipelineStore((s) => s.seedEmptyPipeline)
  const resetCandidatesFromMock = usePipelineStore(
    (s) => s.resetCandidatesFromMock
  )
  const clearFilters = usePipelineStore((s) => s.clearFilters)

  const [loading, setLoading] = React.useState(true)
  const [tab, setTab] = React.useState<TabValue>(
    prefersTable ? "table" : "board"
  )

  React.useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 650)
    return () => window.clearTimeout(t)
  }, [])

  React.useEffect(() => {
    setTab(prefersTable ? "table" : "board")
  }, [prefersTable])

  React.useEffect(() => {
    if (emptyDemo) seedEmptyPipeline()
    else resetCandidatesFromMock()
  }, [emptyDemo, seedEmptyPipeline, resetCandidatesFromMock])

  const filtered = React.useMemo(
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

  const isEmpty = !loading && candidates.length === 0
  const noResults =
    !loading && candidates.length > 0 && filtered.length === 0

  return (
    <>
      <DashboardHeader jobTitle={MOCK_JOB.title} />
      <main className="flex-1 space-y-6 p-4 pb-24 md:pb-6 md:pl-2">
        <JobOverviewCard job={MOCK_JOB} />

        {!isEmpty && (
          <FilterBar className={loading ? "opacity-60" : undefined} />
        )}

        {loading && (
          <Tabs value={tab} onValueChange={(v) => setTab(v as TabValue)}>
            <TabsList variant="line" className="mb-4 w-full justify-start gap-6">
              <TabsTrigger
                value="board"
                className="flex-1 rounded-none border-0 border-b-2 border-transparent bg-transparent px-1 py-2 text-sm text-gray-400 shadow-none after:hidden hover:text-gray-600 focus-visible:ring-0 data-active:border-indigo-500 data-active:bg-transparent data-active:font-medium data-active:text-indigo-600 dark:data-active:bg-transparent sm:flex-none"
              >
                Kanban
              </TabsTrigger>
              <TabsTrigger
                value="table"
                className="flex-1 rounded-none border-0 border-b-2 border-transparent bg-transparent px-1 py-2 text-sm text-gray-400 shadow-none after:hidden hover:text-gray-600 focus-visible:ring-0 data-active:border-indigo-500 data-active:bg-transparent data-active:font-medium data-active:text-indigo-600 dark:data-active:bg-transparent sm:flex-none"
              >
                Table
              </TabsTrigger>
            </TabsList>
            <TabsContent value="board">
              <KanbanSkeleton />
            </TabsContent>
            <TabsContent value="table">
              <TableSkeleton />
            </TabsContent>
          </Tabs>
        )}

        {!loading && isEmpty && (
          <EmptyPipelineState onImport={resetCandidatesFromMock} />
        )}

        {!loading && noResults && (
          <NoResultsState onClear={clearFilters} />
        )}

        {!loading && !isEmpty && !noResults && (
          <Tabs value={tab} onValueChange={(v) => setTab(v as TabValue)}>
            <TabsList variant="line" className="mb-4 w-full justify-start gap-6">
              <TabsTrigger
                value="board"
                className="flex-1 rounded-none border-0 border-b-2 border-transparent bg-transparent px-1 py-2 text-sm text-gray-400 shadow-none after:hidden hover:text-gray-600 focus-visible:ring-0 data-active:border-indigo-500 data-active:bg-transparent data-active:font-medium data-active:text-indigo-600 dark:data-active:bg-transparent sm:flex-none"
              >
                Kanban
              </TabsTrigger>
              <TabsTrigger
                value="table"
                className="flex-1 rounded-none border-0 border-b-2 border-transparent bg-transparent px-1 py-2 text-sm text-gray-400 shadow-none after:hidden hover:text-gray-600 focus-visible:ring-0 data-active:border-indigo-500 data-active:bg-transparent data-active:font-medium data-active:text-indigo-600 dark:data-active:bg-transparent sm:flex-none"
              >
                Table
              </TabsTrigger>
            </TabsList>
            <TabsContent value="board" className="mt-0">
              <PipelineKanban />
            </TabsContent>
            <TabsContent value="table" className="mt-0">
              <CandidateTable />
            </TabsContent>
          </Tabs>
        )}
      </main>
      <CandidateDrawer />
    </>
  )
}
