"use client"

import type { ReactNode } from "react"
import { openBooking, type BookingPrefill } from "@/lib/booking"
import { primaryButton } from "@/lib/site"

export function BookButton({ source, service, prefill, className = primaryButton, children = "Book a 30-minute call" }: {
  source: string; service?: string; prefill?: BookingPrefill; className?: string; children?: ReactNode
}) {
  return <button type="button" onClick={() => openBooking(source, service, prefill)} className={className}>{children}</button>
}
