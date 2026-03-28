import { Suspense } from "react"

import { DashboardBottomNav } from "@/components/pipeline/dashboard-bottom-nav"
import { DashboardSidebar } from "@/components/pipeline/dashboard-sidebar"

function SidebarFallback() {
  return (
    <aside className="hidden w-56 shrink-0 flex-col border-r border-indigo-800 bg-gradient-to-b from-indigo-950 to-indigo-900 md:flex" />
  )
}

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F0EFFF] bg-[radial-gradient(circle,_#c7c5f4_1px,_transparent_1px)] [background-size:24px_24px] md:flex-row">
      <Suspense fallback={<SidebarFallback />}>
        <DashboardSidebar />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      <Suspense fallback={null}>
        <DashboardBottomNav />
      </Suspense>
    </div>
  )
}
