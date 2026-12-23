import type { Slot } from "@/lib/booking-contract"

// Hours most people would take a call, in the visitor's own timezone. If none fit, show everything.
const START = 7
const END = 21

export function civilSlots(slots: Slot[]): Slot[] {
  const kept = slots.filter((slot) => {
    const hour = new Date(slot.start).getHours()
    return hour >= START && hour < END
  })
  return kept.length ? kept : slots
}
