import type { ReactNode } from "react"
import Link from "next/link"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { cn } from "@/lib/utils"

function CrumbLink({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      className={cn("text-sm text-indigo-400 transition-colors hover:text-indigo-500")}
    >
      {children}
    </Link>
  )
}

export function DashboardHeader({ jobTitle }: { jobTitle: string }) {
  return (
    <header className="shrink-0 border-b border-indigo-100 bg-white/80 px-6 py-3 shadow-sm backdrop-blur-sm">
      <Breadcrumb>
        <BreadcrumbList className="text-sm text-indigo-400">
          <BreadcrumbItem>
            <CrumbLink href="/jobs/frontend-engineer/pipeline">Jobs</CrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="text-indigo-200 [&>svg]:text-indigo-200" />
          <BreadcrumbItem>
            <CrumbLink href="/jobs/frontend-engineer/pipeline">
              {jobTitle}
            </CrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="text-indigo-200 [&>svg]:text-indigo-200" />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-medium text-indigo-700">
              Pipeline
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </header>
  )
}
