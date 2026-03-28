"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type SliderProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange"
> & {
  defaultValue?: number[]
  value?: number[]
  onValueChange?: (value: number[]) => void
  min?: number
  max?: number
  step?: number
}

function Slider({
  className,
  defaultValue,
  value: controlledValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  ...props
}: SliderProps) {
  const [internal, setInternal] = React.useState<[number, number]>(() => {
    const d = defaultValue ?? [min, max]
    return [Number(d[0] ?? min), Number(d[1] ?? max)]
  })

  const value: [number, number] =
    controlledValue !== undefined
      ? [
          Number(controlledValue[0] ?? min),
          Number(controlledValue[1] ?? max),
        ]
      : internal

  const setPair = (pair: [number, number]) => {
    const lo = Math.min(pair[0], pair[1])
    const hi = Math.max(pair[0], pair[1])
    const next: [number, number] = [
      Math.max(min, Math.min(max, lo)),
      Math.max(min, Math.min(max, hi)),
    ]
    if (controlledValue === undefined) setInternal(next)
    onValueChange?.(next)
  }

  const loPct = ((value[0] - min) / (max - min)) * 100
  const hiPct = ((value[1] - min) / (max - min)) * 100

  const inputClass =
    "slider-range-input pointer-events-none absolute inset-0 z-[1] h-8 w-full cursor-pointer appearance-none bg-transparent outline-none [&::-moz-range-track]:h-1 [&::-moz-range-track]:bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:mt-[-5px] [&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:cursor-grab [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-ring [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow active:[&::-moz-range-thumb]:cursor-grabbing [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:mt-[-5px] [&::-webkit-slider-thumb]:box-border [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-ring [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow active:[&::-webkit-slider-thumb]:cursor-grabbing"

  return (
    <div
      className={cn("relative h-8 w-full touch-none select-none", className)}
      data-slot="slider"
      {...props}
    >
      <div className="pointer-events-none absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-muted" />
      <div
        className="pointer-events-none absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary"
        style={{
          left: `${loPct}%`,
          width: `${Math.max(hiPct - loPct, 0)}%`,
        }}
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value[0]}
        aria-label="Minimum score"
        onChange={(e) => {
          const v = Number(e.target.value)
          if (v <= value[1]) setPair([v, value[1]])
          else setPair([value[1], v])
        }}
        className={cn(inputClass, "z-2")}
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value[1]}
        aria-label="Maximum score"
        onChange={(e) => {
          const v = Number(e.target.value)
          if (v >= value[0]) setPair([value[0], v])
          else setPair([v, value[0]])
        }}
        className={cn(inputClass, "z-3")}
      />
    </div>
  )
}

export { Slider }
