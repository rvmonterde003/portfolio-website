"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { focusRing, label } from "@/lib/site"

const parts = ["Server", "API keys", "Workflows", "Dashboard", "Chatbot", "RAG index"]
const apps = ["Email", "Calendar", "Store", "Accounting", "Files", "Team chat"]
const rows = [30, 90, 150, 210, 270, 330]
// Which row each cord lands on, and how far it swings, in the tangled state.
const land = [4, 2, 5, 0, 3, 1]
const swing = [[520, 40], [60, 420], [600, 300], [80, 20], [560, 120], [40, 260]]

const tangled = (i: number) => `M150 ${rows[i]} C ${150 + swing[i][0] / 1.6} ${swing[i][1]}, ${560 - swing[i][0] / 1.4} ${360 - swing[i][1]}, 500 ${rows[land[i]]}`
const clean = (i: number) => `M150 ${rows[i]} C 230 ${rows[i]}, 230 180, 300 180`

const swaps = [
  { old: "Server and scheduler", now: "Scheduled tasks in Claude or ChatGPT" },
  { old: "API integrations", now: "You sign in to each app" },
  { old: "Dashboard app", now: "A page or report, made when you ask" },
  { old: "Chatbot with its own login", now: "The AI you already open every day" },
  { old: "Database", now: "Still a database. Some things should not change." },
]

export function Shift() {
  const box = useRef<HTMLDivElement>(null)
  const [now, setNow] = useState(false)
  const touched = useRef(false)
  const still = useReducedMotion()

  useEffect(() => {
    if (!box.current) return
    let timer = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      timer = window.setTimeout(() => { if (!touched.current) setNow(true) }, 1600)
    }, { threshold: 0.6 })
    observer.observe(box.current)
    return () => { observer.disconnect(); window.clearTimeout(timer) }
  }, [])

  const pick = (value: boolean) => { touched.current = true; setNow(value) }
  const transition = { duration: still ? 0 : 1.1, ease: [0.65, 0, 0.35, 1] as const }

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
      <div ref={box} className="lg:col-span-7">
        <div className="mb-6 inline-flex border border-line/25" role="group" aria-label="Compare the old way and the new way">
          {[["The old way", false], ["The new way", true]].map(([name, value]) => (
            <button key={String(name)} type="button" aria-pressed={now === value} onClick={() => pick(value as boolean)}
              className={`min-h-11 cursor-pointer px-5 ${label} ${now === value ? "bg-ink text-surface" : "hover:bg-ink/10"} ${focusRing}`}>{name}</button>
          ))}
        </div>
        <svg viewBox="0 0 640 360" className="w-full" role="img"
          aria-label={now ? "Six apps, each with one cord into your AI, then one cord to you" : "Six custom parts joined by tangled cords"}>
          <g fill="none">
            {rows.map((_, i) => (
              <motion.path key={i} initial={false} animate={{ d: now ? clean(i) : tangled(i) }} transition={{ ...transition, delay: still ? 0 : i * 0.05 }}
                className="stroke-ink" strokeWidth={now ? 1.5 : 2} strokeOpacity={now ? 0.55 : 0.8} />
            ))}
            <motion.path d="M400 180 L 500 180" initial={false} animate={{ opacity: now ? 1 : 0 }} transition={transition} className="stroke-ink" strokeWidth={2.5} />
          </g>
          {rows.map((y, i) => (
            <g key={y}>
              <rect x={10} y={y - 19} width={140} height={38} className="fill-surface-alt stroke-ink/30 dark:fill-surface" />
              <text x={80} y={y + 6} textAnchor="middle" className="fill-ink font-sans text-[17px] font-semibold">{now ? apps[i] : ["Your store", "Your email", "Your files", "Your books", "Your team", "You"][i]}</text>
              <motion.g initial={false} animate={{ opacity: now ? 0 : 1 }} transition={transition}>
                <rect x={500} y={y - 19} width={130} height={38} className="fill-surface-alt stroke-ink/30 dark:fill-surface" />
                <text x={565} y={y + 6} textAnchor="middle" className="fill-ink font-sans text-[17px] font-semibold">{parts[i]}</text>
              </motion.g>
            </g>
          ))}
          <motion.g initial={false} animate={{ opacity: now ? 1 : 0 }} transition={transition}>
            <rect x={300} y={130} width={100} height={100} className="fill-ink" />
            <text x={350} y={187} textAnchor="middle" className="fill-surface font-sans text-[20px] font-bold">Your AI</text>
            <rect x={500} y={150} width={110} height={60} className="fill-surface-alt stroke-ink dark:fill-surface" strokeWidth={2} />
            <text x={555} y={187} textAnchor="middle" className="fill-ink font-sans text-[20px] font-bold">You</text>
          </motion.g>
        </svg>
      </div>
      <dl className="self-center border-t border-line/20 lg:col-span-5">
        {swaps.map((row) => (
          <div key={row.old} className="border-b border-line/20 py-4">
            <dt className={`text-sm text-ink-muted ${row.old === "Database" ? "" : "line-through decoration-1"}`}>{row.old}</dt>
            <dd className="mt-1 text-lg font-semibold tracking-tight">{row.now}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
