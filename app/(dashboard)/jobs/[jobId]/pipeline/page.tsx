import { Suspense } from "react"

import { PipelineDashboard } from "@/components/pipeline/pipeline-dashboard"
import { KanbanSkeleton } from "@/components/pipeline/pipeline-skeletons"

export default function JobPipelinePage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 flex-col">
          <div className="h-14 shrink-0 border-b bg-card/80" />
          <div className="p-6">
            <KanbanSkeleton />
          </div>
        </div>
      }
    >
      <PipelineDashboard />
    </Suspense>
  )
}
