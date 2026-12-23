"use client"

import { useEffect, useRef, useState } from "react"
import { nativeBookingEnabled, openBooking } from "@/lib/booking"
import type { AvailabilityResponse, Slot } from "@/lib/booking-contract"
import { DAY_MS, manilaDate } from "@/lib/server/slots"
import { civilSlots } from "@/lib/civil-slots"
import { focusRing, label } from "@/lib/site"

// Spread the offer: at most two times a day, four in total.
function pickSlots(slots: Slot[]) {
  const perDay = new Map<string, number>()
  return civilSlots(slots).filter((slot) => {
    const day = new Date(slot.start).toDateString()
    const count = perDay.get(day) ?? 0
    perDay.set(day, count + 1)
    return count < 2
  }).slice(0, 4)
}

export function NextSlots({ source }: { source: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [slots, setSlots] = useState<Slot[] | null>(null)

  useEffect(() => {
    if (!nativeBookingEnabled() || !box.current) return
    const controller = new AbortController()
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      fetch(`/api/availability?from=${manilaDate(new Date(Date.now() + DAY_MS))}&days=7`, { signal: controller.signal, cache: "no-store" })
        .then((response) => (response.ok ? response.json() as Promise<AvailabilityResponse> : Promise.reject(new Error("unavailable"))))
        .then((data) => setSlots(pickSlots(data.slots)))
        // The main button still works, so a failed preview stays quiet.
        .catch(() => { if (!controller.signal.aborted) setSlots([]) })
    }, { rootMargin: "300px" })
    observer.observe(box.current)
    return () => { observer.disconnect(); controller.abort() }
  }, [])

  return (
    <div ref={box} className="min-h-px w-full max-w-xl">
      {slots && slots.length > 0 && <>
        <p className={`${label} mb-3 text-ink-muted`}>Next open times, in your timezone</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {slots.map((slot) => (
            <button key={slot.start} type="button" onClick={() => openBooking(source, undefined, { slot })}
              className={`min-h-12 cursor-pointer rounded-sm border border-line/30 px-4 py-3 text-left text-base font-semibold transition-colors hover:bg-ink hover:text-surface ${focusRing}`}>
              {new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(slot.start))}
            </button>
          ))}
        </div>
      </>}
    </div>
  )
}
