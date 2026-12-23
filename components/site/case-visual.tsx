"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import type { Visual } from "@/lib/work"

const DotSphere = dynamic(() => import("@/components/dot-sphere"), { ssr: false })
const box = "flex min-h-12 items-center justify-center border border-line/30 px-3 text-center text-sm font-semibold"

function Sphere() {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: "100px" })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className="h-full w-full">{near && <DotSphere />}</div>
}

function Confirm() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-6 sm:p-10">
      <p className="self-end bg-ink px-4 py-3 text-sm font-semibold text-surface">Draft a follow-up for Tuesday</p>
      <div className="border border-line/30 p-4 text-sm">
        <p className="font-semibold">Draft ready. Nothing is sent yet.</p>
        <p className="mt-1 text-ink-muted">Read it, change it, then approve it.</p>
        <div className="mt-4 grid grid-cols-2 gap-2"><span className={`${box} bg-ink text-surface`}>Approve</span><span className={box}>Edit</span></div>
      </div>
    </div>
  )
}

const bars = [5, 9, 14, 8, 18, 24, 16, 10, 22, 28, 19, 12, 7, 15, 25, 20, 11, 17, 26, 14, 8, 13, 21, 9]
function Wave() {
  return (
    <div className="flex h-full flex-col justify-center gap-8 p-6 sm:p-10">
      <div className="flex h-24 items-center justify-between">
        {bars.map((h, i) => <span key={i} className="wave-bar w-1 bg-ink sm:w-1.5" style={{ height: `${h * 3.4}%`, animationDelay: `${i * -0.13}s` }} />)}
      </div>
      <div>
        <ul className="border-t border-line/30 text-sm">
          {[["Asked before advising", "Yes"], ["Agreed on a next step", "Not yet"]].map(([check, answer]) => (
            <li key={check} className="flex justify-between gap-4 border-b border-line/30 py-2.5"><span>{check}</span><span className="font-semibold">{answer}</span></li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-ink-muted">A fixed rule gives the answer. The AI explains it.</p>
      </div>
    </div>
  )
}

function Review() {
  return (
    <div className="flex h-full items-end gap-2 p-6 sm:p-10">
      {[["Submitted", "38%"], ["AI first pass", "62%"], ["Coach decides", "88%"]].map(([name, h], i) => (
        <div key={name} style={{ height: h }} className={`flex flex-1 items-end border border-line/40 p-3 text-sm font-semibold ${i === 2 ? "bg-ink text-surface" : i === 1 ? "bg-ink/15" : ""}`}>{name}</div>
      ))}
    </div>
  )
}

function Lanes() {
  return (
    <div className="flex h-full flex-col justify-center p-6 sm:p-10">
      <span className={`${box} bg-ink text-surface`}>One job</span>
      <svg viewBox="0 0 300 40" preserveAspectRatio="none" className="h-10 w-full" fill="none" aria-hidden="true">
        {[50, 150, 250].map((x) => <path key={x} d={`M150 0 C 150 20, ${x} 20, ${x} 40`} className="stroke-ink/50" vectorEffect="non-scaling-stroke" />)}
      </svg>
      <div className="grid grid-cols-3 gap-2">{["Research", "Build", "Review"].map((name) => <span key={name} className={box}>{name}</span>)}</div>
      <svg viewBox="0 0 300 40" preserveAspectRatio="none" className="h-10 w-full" fill="none" aria-hidden="true">
        {[50, 150, 250].map((x) => <path key={x} d={`M${x} 0 C ${x} 20, 150 20, 150 40`} className="stroke-ink/50" vectorEffect="non-scaling-stroke" />)}
      </svg>
      <span className={box}>Written to memory</span>
    </div>
  )
}

const visuals = { sphere: Sphere, confirm: Confirm, wave: Wave, review: Review, lanes: Lanes }

export function CaseVisual({ kind }: { kind: Visual }) {
  const Visual = visuals[kind]
  return <div aria-hidden="true" className="h-[300px] overflow-hidden border border-line/15 bg-surface/40 dark:bg-surface-alt/60 sm:h-[360px]"><Visual /></div>
}
