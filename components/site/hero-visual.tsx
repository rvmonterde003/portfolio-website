"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

const RotatingCube = dynamic(() => import("@/components/rotating-cube"), { ssr: false })

// Positions are percentages of a square. Every cord ends at the edge of the cube.
const apps = [
  { name: "Gmail", x: 14, y: 12, d: "M14 12 C 14 34, 26 40, 36 44" },
  { name: "Calendar", x: 50, y: 5, d: "M50 5 C 50 16, 50 22, 50 31" },
  { name: "Shopify", x: 86, y: 12, d: "M86 12 C 86 34, 74 40, 64 44" },
  { name: "QuickBooks", x: 86, y: 88, d: "M86 88 C 86 66, 74 60, 64 56" },
  { name: "Drive", x: 50, y: 95, d: "M50 95 C 50 84, 50 78, 50 69" },
  { name: "Slack", x: 14, y: 88, d: "M14 88 C 14 66, 26 60, 36 56" },
]

export function HeroVisual() {
  const [ready, setReady] = useState(false)
  // Text paints first. The 3D object loads once the page is quiet.
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 300)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <div role="img" aria-label="Six business apps, each with one clean cord into a single AI" className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[560px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        {apps.map((app, i) => (
          <g key={app.name}>
            <path d={app.d} className="stroke-ink/25" strokeWidth="0.4" />
            <path d={app.d} pathLength={100} className="cord-pulse stroke-ink" strokeWidth="0.8" strokeLinecap="round" style={{ animationDelay: `${i * -0.55}s` }} />
          </g>
        ))}
      </svg>
      <div className="absolute inset-[15%]" aria-hidden="true">{ready && <RotatingCube />}</div>
      {apps.map((app) => (
        <span key={app.name} aria-hidden="true" style={{ left: `${app.x}%`, top: `${app.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 border border-line/25 bg-surface px-3 py-2 font-atkinson text-[11px] font-bold uppercase tracking-widest sm:text-xs">
          {app.name}
        </span>
      ))}
    </div>
  )
}
