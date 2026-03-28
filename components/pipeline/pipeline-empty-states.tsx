import { FileSearch, Users } from "lucide-react"

import { Button } from "@/components/ui/button"

export function EmptyPipelineState({
  onImport,
}: {
  onImport: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-indigo-200/80 bg-white/70 px-6 py-16 text-center backdrop-blur-sm">
      <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Users className="size-6" />
      </div>
      <h3 className="text-base font-semibold text-foreground">
        No candidates in this pipeline
      </h3>
      <p className="mt-2 max-w-md text-[11px] text-muted-foreground">
        When applicants apply or are sourced, they will show up here. You can
        also import a list from your ATS or add profiles manually.
      </p>
      <Button className="mt-6" onClick={onImport}>
        Import candidates
      </Button>
    </div>
  )
}

export function NoResultsState({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-indigo-100/80 bg-white/80 px-6 py-14 text-center shadow-sm backdrop-blur-sm">
      <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-white/70 text-muted-foreground ring-1 ring-indigo-100">
        <FileSearch className="size-6" />
      </div>
      <h3 className="text-base font-semibold text-foreground">
        No matching candidates
      </h3>
      <p className="mt-2 max-w-md text-[11px] text-muted-foreground">
        Try widening the score range, clearing stage filters, or shortening your
        search.
      </p>
      <Button variant="secondary" className="mt-6" onClick={onClear}>
        Clear filters
      </Button>
    </div>
  )
}
