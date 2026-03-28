"use client"

import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { BarChart3, Briefcase, Settings, Users } from "lucide-react"

import { cn } from "@/lib/utils"

const pipelineHref = "/jobs/frontend-engineer/pipeline"

const items = [
  { href: pipelineHref, label: "Jobs", icon: Briefcase, match: "jobs" as const },
  {
    href: `${pipelineHref}?view=candidates`,
    label: "People",
    icon: Users,
    match: "candidates" as const,
  },
  { href: "#", label: "Data", icon: BarChart3, match: "none" as const },
  { href: "#", label: "More", icon: Settings, match: "none" as const },
] as const

export function DashboardBottomNav() {
  const pathname = usePathname()
  const search = useSearchParams()
  const view = search.get("view")

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-indigo-100/80 bg-white/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      aria-label="Primary"
    >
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
              "flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-medium",
              active ? "text-primary" : "text-muted-foreground"
            )}
          >
            <Icon className="size-5" />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
