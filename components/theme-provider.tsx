"use client"

import * as React from "react"

/**
 * Permanently enforces Light Mode across the application and removes any stale
 * `dark` class or persisted dark preference.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    const root = document.documentElement
    root.classList.remove("dark")
    root.style.colorScheme = "light"
    try {
      window.localStorage.removeItem("theme")
    } catch {
      // Ignore storage access restrictions
    }
  }, [])

  return <>{children}</>
}
