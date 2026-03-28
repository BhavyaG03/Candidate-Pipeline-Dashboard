import { create } from "zustand"

import { MOCK_CANDIDATES } from "@/data/mock-pipeline"
import type { Candidate, ExperienceBand, PipelineStage } from "@/types"

export type SortColumn =
  | "name"
  | "role"
  | "experience"
  | "score"
  | "stage"
  | "activity"

export type SortDirection = "asc" | "desc"

const defaultFilters = {
  searchQuery: "",
  stageFilter: [] as PipelineStage[],
  experienceFilter: [] as ExperienceBand[],
  scoreRange: [0, 100] as [number, number],
}

export interface PipelineState {
  candidates: Candidate[]
  searchQuery: string
  stageFilter: PipelineStage[]
  experienceFilter: ExperienceBand[]
  scoreRange: [number, number]
  sortColumn: SortColumn
  sortDirection: SortDirection
  selectedCandidateId: string | null
  drawerOpen: boolean

  setSearchQuery: (q: string) => void
  setStageFilter: (stages: PipelineStage[]) => void
  setExperienceFilter: (bands: ExperienceBand[]) => void
  setScoreRange: (range: [number, number]) => void
  setSort: (col: SortColumn) => void
  openDrawer: (id: string) => void
  closeDrawer: () => void
  setCandidateStage: (id: string, stage: PipelineStage) => void
  updateCandidateNotes: (id: string, notes: string) => void
  addInterviewEvent: (id: string, event: Candidate["interviewTimeline"][number]) => void
  removeCandidate: (id: string) => void
  clearFilters: () => void
  resetCandidatesFromMock: () => void
  seedEmptyPipeline: () => void
}

export const usePipelineStore = create<PipelineState>((set) => ({
  candidates: MOCK_CANDIDATES,
  ...defaultFilters,
  sortColumn: "name",
  sortDirection: "asc",
  selectedCandidateId: null,
  drawerOpen: false,

  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setStageFilter: (stageFilter) => set({ stageFilter }),
  setExperienceFilter: (experienceFilter) => set({ experienceFilter }),
  setScoreRange: (scoreRange) => set({ scoreRange }),

  setSort: (sortColumn) =>
    set((s) => ({
      sortColumn,
      sortDirection:
        s.sortColumn === sortColumn && s.sortDirection === "asc"
          ? "desc"
          : "asc",
    })),

  openDrawer: (selectedCandidateId) =>
    set({ selectedCandidateId, drawerOpen: true }),
  closeDrawer: () => set({ drawerOpen: false, selectedCandidateId: null }),

  setCandidateStage: (id, stage) =>
    set((s) => ({
      candidates: s.candidates.map((c) =>
        c.id === id ? { ...c, stage } : c
      ),
    })),

  updateCandidateNotes: (id, notes) =>
    set((s) => ({
      candidates: s.candidates.map((c) =>
        c.id === id ? { ...c, notes } : c
      ),
    })),

  addInterviewEvent: (id, event) =>
    set((s) => ({
      candidates: s.candidates.map((c) =>
        c.id === id
          ? { ...c, interviewTimeline: [...c.interviewTimeline, event] }
          : c
      ),
    })),

  removeCandidate: (id) =>
    set((s) => ({
      candidates: s.candidates.filter((c) => c.id !== id),
      drawerOpen: s.selectedCandidateId === id ? false : s.drawerOpen,
      selectedCandidateId:
        s.selectedCandidateId === id ? null : s.selectedCandidateId,
    })),

  clearFilters: () => set({ ...defaultFilters }),

  resetCandidatesFromMock: () =>
    set({ candidates: MOCK_CANDIDATES, ...defaultFilters }),

  seedEmptyPipeline: () => set({ candidates: [], ...defaultFilters }),
}))
