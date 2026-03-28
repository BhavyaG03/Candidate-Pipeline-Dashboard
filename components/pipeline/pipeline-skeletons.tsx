import { PIPELINE_STAGES } from "@/data/mock-pipeline"

import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function KanbanSkeleton() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {PIPELINE_STAGES.map(({ id, label }) => (
        <div
          key={id}
          className="flex w-[min(100%,260px)] shrink-0 flex-col gap-3 rounded-2xl border border-indigo-200/40 bg-white/70 p-4"
        >
          <div className="flex items-center justify-between px-1 py-1">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-5 w-8 rounded-md" />
          </div>
          <span className="sr-only">{label}</span>
          {Array.from({ length: id === "applied" ? 3 : 2 }).map((_, i) => (
            <div
              key={i}
              className="space-y-2 rounded-2xl border border-white/70 bg-white/80 p-4"
            >
              <Skeleton className="h-4 w-[85%] max-w-[200px]" />
              <Skeleton className="h-3 w-full" />
              <div className="flex justify-between pt-2">
                <Skeleton className="h-5 w-12 rounded-full" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export function TableSkeleton() {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          {["Candidate", "Role", "Exp.", "Score", "Stage", "Activity", ""].map(
            (h) => (
              <TableHead key={h}>{h}</TableHead>
            )
          )}
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: 6 }).map((_, i) => (
          <TableRow key={i}>
            <TableCell>
              <div className="flex items-center gap-2">
                <Skeleton className="size-8 rounded-full" />
                <Skeleton className="h-4 w-28" />
              </div>
            </TableCell>
            <TableCell>
              <Skeleton className="h-4 w-36" />
            </TableCell>
            <TableCell>
              <Skeleton className="h-4 w-10" />
            </TableCell>
            <TableCell>
              <Skeleton className="h-5 w-12 rounded-full" />
            </TableCell>
            <TableCell>
              <Skeleton className="h-4 w-20" />
            </TableCell>
            <TableCell>
              <Skeleton className="h-4 w-24" />
            </TableCell>
            <TableCell>
              <Skeleton className="size-8 rounded-md" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
