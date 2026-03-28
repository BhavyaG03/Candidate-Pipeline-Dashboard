"use client"

import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { BarChart2, Briefcase, Settings, Users } from "lucide-react"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const pipelineHref = "/jobs/frontend-engineer/pipeline"

const items = [
  { href: pipelineHref, label: "Jobs", icon: Briefcase, match: "jobs" as const },
  {
    href: `${pipelineHref}?view=candidates`,
    label: "Candidates",
    icon: Users,
    match: "candidates" as const,
  },
  { href: "#", label: "Analytics", icon: BarChart2, match: "none" as const },
  { href: "#", label: "Settings", icon: Settings, match: "none" as const },
] as const

export function DashboardSidebar({ className }: { className?: string }) {
  const pathname = usePathname()
  const search = useSearchParams()
  const view = search.get("view")

  return (
    <aside
      className={cn(
        "hidden min-h-screen w-56 shrink-0 flex-col border-r border-indigo-800 bg-gradient-to-b from-indigo-950 to-indigo-900 text-white md:flex",
        className
      )}
    >
      <div className="flex h-14 shrink-0 items-center border-b border-indigo-800/50 px-4">
        <Link href="/" className="text-xl font-bold text-white">
          HireHub
        </Link>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-2">
        {items.map(({ href, label, icon: Icon, match }) => {
          const onPipeline =
            pathname === pipelineHref || pathname.startsWith("/jobs/")
          let active = false
          if (match === "jobs") {
            active = onPipeline && view !== "candidates"
          } else if (match === "candidates") {
            active = onPipeline && view === "candidates"
          }
          return (
            <Link
              key={label}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-4 py-3 text-indigo-200 transition-all duration-150 hover:bg-indigo-800 hover:text-white",
                active && "bg-indigo-500 font-medium text-white"
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>
      <div className="mt-auto flex shrink-0 justify-center border-t border-indigo-800/50 p-4">
        <Tooltip>
          <TooltipTrigger>
            <div
              className="flex size-11 cursor-default items-center justify-center rounded-full bg-indigo-700 text-xs font-semibold text-white ring-2 ring-indigo-400 transition-opacity hover:opacity-95"
              aria-label="Account"
            >
              JL
            </div>
          </TooltipTrigger>
          <TooltipContent side="right">Jordan Lee · Hiring manager</TooltipContent>
        </Tooltip>
      </div>
    </aside>
  )
}
