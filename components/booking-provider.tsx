"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { subscribeToBooking, type BookingIntent } from "@/lib/booking"

const loadModal = () => import("@/components/booking-modal")
const BookingModal = dynamic(() => loadModal().then((module) => module.BookingModal), { ssr: false })

export function BookingProvider() {
  const [request, setRequest] = useState<(BookingIntent & { id: number }) | null>(null)
  const [open, setOpen] = useState(false)
  const sequence = useRef(0)
  const trigger = useRef<HTMLElement | null>(null)

  useEffect(() => subscribeToBooking((intent) => {
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setRequest({ ...intent, id: ++sequence.current })
    setOpen(true)
  }), [])

  // Fetch the modal once the page is quiet, so the first click opens it at once.
  useEffect(() => {
    const id = window.setTimeout(() => void loadModal().catch(() => {}), 3500)
    return () => window.clearTimeout(id)
  }, [])

  if (!request) return null
  return (
    <BookingModal
      key={request.id}
      source={request.source}
      service={request.service}
      slot={request.slot}
      note={request.note}
      aiTool={request.aiTool}
      open={open}
      onOpenChange={setOpen}
      onCloseAutoFocus={(event) => {
        event.preventDefault()
        trigger.current?.focus()
      }}
    />
  )
}
