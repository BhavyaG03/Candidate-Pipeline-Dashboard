import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

function tierClass(score: number): string {
  if (score >= 90) return "bg-indigo-500 text-white"
  if (score >= 76) return "bg-emerald-500 text-white"
  if (score >= 60) return "bg-amber-400 text-white"
  return "bg-red-500 text-white"
}

export function ScoreBadge({
  score,
  className,
}: {
  score: number
  className?: string
}) {
  return (
    <Badge
      variant="default"
      className={cn(
        "h-auto rounded-full border-0 px-2.5 py-1 text-[11px] font-bold tabular-nums",
        tierClass(score),
        className
      )}
    >
      {score}%
    </Badge>
  )
}
