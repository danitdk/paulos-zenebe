"use client"

import * as React from "react"
import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons"
import { useTheme } from "next-themes"

import { Icon } from "@/components/site/icon"

/**
 * Light and dark are both first-class here, so the toggle is a real control
 * rather than a hidden hotkey. It renders a fixed-size shell before mount so
 * the header never shifts when the resolved theme arrives.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  const isDark = resolvedTheme === "dark"

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} theme` : "Switch theme"}
      className="grid size-10 place-items-center rounded-md text-muted-foreground transition-colors duration-300 ease-out-expo hover:bg-muted hover:text-foreground"
    >
      {mounted ? (
        <Icon icon={isDark ? Sun03Icon : Moon02Icon} size={18} />
      ) : (
        <span className="size-[18px]" />
      )}
    </button>
  )
}
