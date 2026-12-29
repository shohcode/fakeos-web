"use client"

import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cn } from "@/lib/utils"

function Progress({
  className,
  value,
  ...props
}: ProgressPrimitive.Root.Props) {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      className={cn("w-full flex flex-col", className)}
      {...props}
    >
      <ProgressPrimitive.Track className="relative h-2 w-full overflow-hidden rounded-full bg-white/10">
        <ProgressPrimitive.Indicator className="h-full w-full rounded-full bg-accent transition-all" />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  )
}

export { Progress }