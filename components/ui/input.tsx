import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        // Base sizing and layout
        "h-9 w-full min-w-0 rounded-lg border px-3 py-2 text-sm outline-none transition-[color,box-shadow,border,background]",
        // Pokemon TCG mobile-inspired surface and typography
        "text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500",
        // Soft card-like surface with slight golden tint
        "bg-gradient-to-b from-white/80 to-amber-50/40 dark:from-zinc-900/50 dark:to-zinc-800/40",
        // Subtle golden border, lifts on hover
        "border-amber-300/60 dark:border-amber-300/30 hover:border-amber-400/70 dark:hover:border-amber-300/50",
        // Gentle elevation
        "shadow-sm [box-shadow:0_1px_0_rgba(255,255,255,0.6)_inset,0_1px_2px_rgba(0,0,0,0.06)]",
        // File input button normalization
        "file:inline-flex file:h-7 file:items-center file:justify-center file:rounded-md file:border-0 file:bg-transparent file:px-2 file:text-sm file:font-medium file:text-foreground",
        // Selection colors (blue like Pokémon UI accent)
        "selection:bg-sky-500 selection:text-white",
        // Focus ring — vivid sky blue glow with matching border
        "focus-visible:ring-[3px] focus-visible:ring-sky-400/40 dark:focus-visible:ring-sky-500/30 focus-visible:border-sky-400 dark:focus-visible:border-sky-500",
        // Invalid state — red accent
        "aria-invalid:border-red-500 aria-invalid:ring-red-500/20 dark:aria-invalid:ring-red-500/30",
        // Disabled state — dim surface
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-80 disabled:bg-zinc-100/60 dark:disabled:bg-zinc-800/40 disabled:border-zinc-300 dark:disabled:border-zinc-700",
        className
      )}
      {...props}
    />
  )
}

export { Input }
