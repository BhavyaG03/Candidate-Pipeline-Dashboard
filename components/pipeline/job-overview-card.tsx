import type { JobOverview } from "@/types"
import {
  Briefcase,
  Building2,
  MapPin,
  TrendingUp,
  User,
  Users,
} from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function JobOverviewCard({ job }: { job: JobOverview }) {
  const stats = [
    { label: "Job title", value: job.title, Icon: Briefcase },
    { label: "Department", value: job.department, Icon: Building2 },
    { label: "Location", value: job.location, Icon: MapPin },
    { label: "Open positions", value: String(job.openPositions), Icon: Users },
    { label: "Hiring manager", value: job.hiringManager, Icon: User },
    {
      label: "Total applicants",
      value: String(job.totalApplicants),
      Icon: TrendingUp,
    },
  ] as const

  return (
    <Card className="gap-0 rounded-2xl border border-indigo-100 bg-white/80 p-6 shadow-md ring-0 backdrop-blur-md">
      <CardHeader className="p-0">
        <CardTitle className="mb-4 text-lg font-semibold tracking-tight text-gray-900">
          Job overview
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="flex flex-wrap divide-x divide-indigo-100">
          {stats.map((s) => (
            <div
              key={s.label}
              className="min-w-[140px] flex-1 px-4 first:pl-0 last:pr-0 sm:min-w-0"
            >
              <s.Icon
                className="mb-1.5 size-4 text-indigo-400"
                aria-hidden
              />
              <p className="mb-1 text-[11px] font-medium tracking-widest text-indigo-400 uppercase">
                {s.label}
              </p>
              <p className="text-base font-semibold text-gray-900">{s.value}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
