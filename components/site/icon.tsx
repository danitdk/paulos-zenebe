import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"

import { cn } from "@/lib/utils"

/**
 * Single icon entry point for the whole project.
 *
 * One family (Hugeicons) and one stroke weight (1.5) everywhere. Routing every
 * icon through here is what stops a second family or a heavier stroke drifting
 * in later, and it means no SVG paths are ever hand-written.
 */
export function Icon({
  icon,
  size = 18,
  strokeWidth = 1.5,
  className,
  ...props
}: {
  icon: IconSvgElement
  size?: number
  strokeWidth?: number
  className?: string
} & React.ComponentPropsWithoutRef<"svg">) {
  return (
    <HugeiconsIcon
      icon={icon}
      size={size}
      strokeWidth={strokeWidth}
      className={cn("shrink-0", className)}
      aria-hidden
      {...props}
    />
  )
}
