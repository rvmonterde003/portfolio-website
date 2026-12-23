"use client"

import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import { track } from "@vercel/analytics"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer"
import { useIsMobile } from "@/hooks/use-mobile"
import { civilSlots } from "@/lib/civil-slots"
import { bookingFallbackUrl, type BookingIntent } from "@/lib/booking"
import { AI_TOOL_LABELS, AI_TOOLS, bookRequestSchema, SERVICE_LABELS, toService, type AiTool, type AvailabilityResponse, type BookingError, type BookResponse, type Slot } from "@/lib/booking-contract"
import { DAY_MS, manilaDate, manilaMidnight } from "@/lib/server/slots"

const label = "font-atkinson text-xs font-bold uppercase tracking-widest"
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
const button = `min-h-11 rounded-sm border border-line/30 px-3 py-2 text-sm hover:bg-ink/10 disabled:cursor-not-allowed disabled:opacity-50 ${focus}`
const input = `w-full min-w-0 rounded-sm border border-line/30 bg-surface px-3 py-2 text-base text-ink ${focus}`
const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim()
// The server rejects this development token outside its mock mode.
const initialToken = !sitekey && process.env.NODE_ENV !== "production" ? "mock" : ""

type Turnstile = {
  ready: (callback: () => void) => void
  render: (container: HTMLElement, options: {
    sitekey: string; theme: "auto"; size: "flexible"; callback: (token: string) => void
    "expired-callback": () => void; "error-callback": () => void
  }) => string
  remove: (id: string) => void
  reset: (id: string) => void
}

function turnstileApi() {
  return (window as Window & { turnstile?: Turnstile }).turnstile
}

let scriptPromise: Promise<Turnstile> | undefined
function loadTurnstile(): Promise<Turnstile> {
  const existing = turnstileApi()
  if (existing) return new Promise((resolve) => existing.ready(() => resolve(existing)))
  if (scriptPromise) return scriptPromise
  scriptPromise = new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement("script")
    const timeout = window.setTimeout(fail, 15000)
    function fail() {
      window.clearTimeout(timeout)
      script.remove()
      reject(new Error("Verification could not load."))
    }
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
    script.async = true
    script.onerror = fail
    script.onload = () => {
      const api = turnstileApi()
      if (!api) return fail()
      api.ready(() => {
        window.clearTimeout(timeout)
        resolve(api)
      })
    }
    document.head.appendChild(script)
  }).catch((error: unknown) => {
    scriptPromise = undefined
    throw error
  })
  return scriptPromise
}

function Verification({ onToken, resetVersion }: { onToken: (token: string) => void; resetVersion: number }) {
  const container = useRef<HTMLDivElement>(null)
  const widget = useRef<{ api: Turnstile; id: string } | null>(null)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!sitekey) return
    let cancelled = false
    onToken("")
    setError(false)
    loadTurnstile().then((api) => {
      if (cancelled || !container.current) return
      const id = api.render(container.current, {
        sitekey, theme: "auto", size: "flexible",
        callback: (token) => { if (!cancelled) { setError(false); onToken(token) } },
        "expired-callback": () => { if (!cancelled) { onToken(""); setError(true) } },
        "error-callback": () => { if (!cancelled) { onToken(""); setError(true) } },
      })
      widget.current = { api, id }
    }).catch(() => { if (!cancelled) setError(true) })
    return () => {
      cancelled = true
      if (widget.current) widget.current.api.remove(widget.current.id)
      widget.current = null
    }
  }, [attempt, onToken])

  useEffect(() => {
    if (!resetVersion || !widget.current) return
    onToken("")
    setError(false)
    widget.current.api.reset(widget.current.id)
  }, [resetVersion, onToken])

  if (!sitekey) return null
  return (
    <div className="space-y-2">
      <p className={label}>Verification</p>
      <div ref={container} className="min-h-16 w-full" />
      {error && <div role="status" className="space-y-2 text-sm">
        <p>Verification expired or could not load. Please retry.</p>
        <button type="button" className={button} onClick={() => setAttempt((value) => value + 1)}>Retry verification</button>
      </div>}
    </div>
  )
}

function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
}

function addDays(date: Date, count: number) {
  const result = new Date(date)
  result.setDate(result.getDate() + count)
  return result
}

class ApiError extends Error {
  constructor(readonly status: number, readonly detail?: BookingError) { super("Booking request failed") }
}

async function responseJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const detail = await response.json().catch(() => undefined) as BookingError | undefined
    throw new ApiError(response.status, detail)
  }
  return response.json() as Promise<T>
}

const CHECK_FIELDS = "Check the highlighted fields"

function errorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 429) return "Too many requests. Please try again later."
    if (error.status === 503) return "Booking is temporarily unavailable. You can use the booking link below."
    if (error.status === 403) return "We couldn't verify this booking. Use a permanent email and complete verification again."
    if (error.status === 400) return CHECK_FIELDS
  }
  return "Could not connect. Please retry."
}

type FieldName = "name" | "email" | "aiTool" | "note"
const FIELD_COPY: Record<FieldName, string> = {
  name: "Enter your name.",
  email: "Enter a valid email.",
  aiTool: "Choose one.",
  note: "Add a few words, so I can prepare.",
}

type Props = BookingIntent & {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCloseAutoFocus: (event: Event) => void
}

export function BookingModal({ source, service, slot: initialSlot, note: initialNote, aiTool: initialTool, open, onOpenChange, onCloseAutoFocus }: Props) {
  const mobile = useIsMobile()
  const id = useId()
  const [openedAt] = useState(() => new Date())
  const [timezone] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone)
  const [day, setDay] = useState("")
  const [week, setWeek] = useState(0)
  const [slots, setSlots] = useState<Slot[]>([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState<unknown>(null)
  const [refresh, setRefresh] = useState(0)
  const [selected, setSelected] = useState<Slot | null>(initialSlot ?? null)
  const [step, setStep] = useState<"time" | "form" | "done">(initialSlot ? "form" : "time")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [org, setOrg] = useState("")
  const [aiTool, setAiTool] = useState<AiTool | "">(initialTool ?? "")
  const [note, setNote] = useState(initialNote ?? "")
  const [company, setCompany] = useState("")
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [showErrors, setShowErrors] = useState(false)
  const [token, setToken] = useState(initialToken)
  const [resetVersion, setResetVersion] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState("")
  const [fallback, setFallback] = useState(false)
  const [confirmedEmail, setConfirmedEmail] = useState("")
  const submission = useRef(false)
  const completed = useRef(false)
  const formHeading = useRef<HTMLHeadingElement>(null)
  const successHeading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (open && sitekey) void loadTurnstile().catch(() => { /* The form offers a retry. */ })
  }, [open])

  useEffect(() => {
    if (step === "form") formHeading.current?.focus()
    if (step === "done") successHeading.current?.focus()
  }, [step])

  useEffect(() => {
    if (!open) return
    const controller = new AbortController()
    setLoading(true)
    setFetchError(null)
    // Fetch three seven-day windows using Manila calendar dates, regardless of visitor timezone.
    const first = manilaMidnight(manilaDate(openedAt)).getTime()
    const windows = [0, 7, 14].map((offset) => manilaDate(new Date(first + offset * DAY_MS)))
    Promise.all(windows.map(async (from) => {
      const response = await fetch(`/api/availability?from=${from}&days=7`, { signal: controller.signal, cache: "no-store" })
      return responseJson<AvailabilityResponse>(response)
    })).then((results) => {
      if (controller.signal.aborted) return
      const unique = new Map(results.flatMap((result) => result.slots).map((slot) => [slot.start, slot]))
      setSlots(civilSlots([...unique.values()].filter((slot) => Date.parse(slot.start) > Date.now()).sort((a, b) => Date.parse(a.start) - Date.parse(b.start))))
    }).catch((error: unknown) => {
      if (!controller.signal.aborted) setFetchError(error)
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false)
    })
    return () => controller.abort()
  }, [open, openedAt, refresh])

  const timeFormat = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", timeZone: timezone })
  const fullDate = new Intl.DateTimeFormat(undefined, { dateStyle: "full", timeZone: timezone })
  // A Manila workday may be a visitor weekend. Keep every local date with slots.
  const days = [...new Map(slots.map((slot) => {
    const date = new Date(slot.start)
    date.setHours(0, 0, 0, 0)
    return [dateKey(date), date] as const
  })).values()]
  const firstDay = new Date(openedAt)
  firstDay.setHours(0, 0, 0, 0)
  const weekStart = addDays(firstDay, week * 7)
  const weekEnd = addDays(weekStart, 7)
  const weekDays = days.filter((date) => date >= weekStart && date < weekEnd)
  const activeDay = weekDays.some((date) => dateKey(date) === day) ? day : weekDays[0] ? dateKey(weekDays[0]) : ""
  const daySlots = slots.filter((slot) => dateKey(new Date(slot.start)) === activeDay)
  const weekHasSlots = weekDays.length > 0

  function retryAvailability() {
    setLoading(true)
    setFetchError(null)
    setRefresh((value) => value + 1)
  }

  const request = { start: selected?.start ?? "", name, email, org, note, aiTool, source, service: toService(service) ?? "intro", turnstileToken: token, company }
  const validation = bookRequestSchema.safeParse(request)
  const fieldErrors: Partial<Record<FieldName, string[]>> = validation.success ? {} : validation.error.flatten().fieldErrors
  function fieldError(field: FieldName) {
    return (touched[field] || showErrors) && fieldErrors[field] ? FIELD_COPY[field] : ""
  }
  function markTouched(field: FieldName) {
    setTouched((value) => ({ ...value, [field]: true }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selected || !token || submission.current || completed.current) return
    const parsed = bookRequestSchema.safeParse(request)
    if (!parsed.success) {
      setShowErrors(true)
      setMessage(CHECK_FIELDS)
      return
    }
    submission.current = true
    setSubmitting(true)
    setMessage("")
    setFallback(false)
    try {
      const response = await fetch("/api/book", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) })
      const result = await responseJson<BookResponse>(response)
      if (result.status !== "confirmed") throw new Error("Unexpected booking response")
      setConfirmedEmail(parsed.data.email)
      setStep("done")
      if (!completed.current) {
        completed.current = true
        track("booking_completed", { source, service: parsed.data.service })
      }
    } catch (error: unknown) {
      if (sitekey) { setToken(""); setResetVersion((value) => value + 1) }
      if (error instanceof ApiError && error.status === 409) {
        setMessage("That time was just taken. Choose another time; your details are saved.")
        setSelected(null)
        setStep("time")
        retryAvailability()
      } else {
        if (error instanceof ApiError && error.status === 400) setShowErrors(true)
        setMessage(errorMessage(error))
        setFallback(error instanceof ApiError && (error.status === 503 || (error.status === 403 && !sitekey)))
      }
    } finally {
      submission.current = false
      setSubmitting(false)
    }
  }

  const fallbackLink = <a href={bookingFallbackUrl(source)} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center ${button}`}>Use the alternative booking page</a>
  const Title = mobile ? DrawerTitle : DialogTitle
  const Description = mobile ? DrawerDescription : DialogDescription
  const content = <>
    <div className="space-y-2 pr-8">
      <p className={label}>{step === "time" ? "Step 1 of 2" : step === "form" ? "Step 2 of 2" : "Done"}</p>
      <Title ref={successHeading} tabIndex={-1} className="text-2xl font-bold tracking-tight text-ink outline-none">{step === "done" ? "You're booked" : "Book a 30-minute call"}</Title>
      <Description className="break-words text-sm text-ink-muted">{step === "done" ? `Invite sent to ${confirmedEmail} with a Google Meet link.` : "Free, on Google Meet, with me and not a sales rep."}{step !== "done" && toService(service) && toService(service) !== "intro" ? ` Topic: ${SERVICE_LABELS[toService(service)!]}.` : ""}</Description>
    </div>
    <div aria-live="polite" aria-atomic="true" role="status" className="text-sm">
      {message && !(message === CHECK_FIELDS && validation.success) && <p className="rounded-sm border border-line/30 p-3">{message}</p>}
      {submitting && <p>Sending your invitation…</p>}
      {step === "done" && <p className="sr-only">Invite sent to {confirmedEmail} with a Google Meet link.</p>}
    </div>
    {fallback && fallbackLink}
    {step === "time" && <div className="space-y-5">
      <fieldset>
        <legend className={`${label} mb-3`}>Pick a day</legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {days.map((date) => <button key={dateKey(date)} type="button" aria-pressed={activeDay === dateKey(date)} aria-label={fullDate.format(date)} onClick={() => {
            setDay(dateKey(date))
            setWeek(Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(firstDay.getFullYear(), firstDay.getMonth(), firstDay.getDate())) / (7 * DAY_MS)))
            setSelected(null)
          }} className={`${button} ${activeDay === dateKey(date) ? "bg-ink text-surface hover:bg-ink/90" : ""}`}>
            <span className="block text-xs">{date.toLocaleDateString(undefined, { weekday: "short" })}</span>
            <span className="block font-semibold">{date.toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
          </button>)}
        </div>
      </fieldset>
      <section aria-labelledby={`${id}-times`} aria-busy={loading} className="space-y-3">
        <h3 id={`${id}-times`} className={label}>Pick a time</h3>
        <p className="break-words text-sm text-ink-muted">Times are in your timezone: {timezone}</p>
        {loading ? <div role="status">
          <span className="sr-only">Loading available times</span>
          <div className="grid grid-cols-2 gap-2" aria-hidden="true">{Array.from({ length: 6 }, (_, index) => <div key={index} className="h-11 animate-pulse rounded-sm bg-ink/10 motion-reduce:animate-none" />)}</div>
        </div> : fetchError ? <div role="status" className="space-y-3 text-sm">
          <p>{errorMessage(fetchError)}</p>
          <button type="button" className={button} onClick={retryAvailability}>Retry availability</button>
          {fetchError instanceof ApiError && (fetchError.status === 503 || (fetchError.status === 403 && !sitekey)) && <div>{fallbackLink}</div>}
        </div> : !weekHasSlots ? <div role="status" className="space-y-3">
          <p>No open times this week</p>
          {week < 2 ? <button type="button" className={button} onClick={() => { setWeek((value) => value + 1); setDay(""); setSelected(null) }}>Next week</button> : <p className="text-sm text-ink-muted">No later times in the next three weeks. Please check back soon.</p>}
        </div> : !daySlots.length ? <p role="status" className="text-sm text-ink-muted">No open times on this day. Choose another day.</p> : <div className="grid grid-cols-2 gap-2">
          {daySlots.map((slot) => <button type="button" key={slot.start} className={button} onClick={() => { track("booking_slot_picked", { source }); setSelected(slot); setStep("form") }}>
            {timeFormat.format(new Date(slot.start))} – {timeFormat.format(new Date(slot.end))}
          </button>)}
        </div>}
      </section>
    </div>}
    {step === "form" && selected && <form onSubmit={submit} className="space-y-4">
      <div className="flex items-end justify-between gap-4 border-b border-line/20 pb-4">
        <div className="space-y-2"><h3 ref={formHeading} tabIndex={-1} className={`${label} outline-none`}>Your details</h3>
        <p className="text-sm">{fullDate.format(new Date(selected.start))}<br />{timeFormat.format(new Date(selected.start))} – {timeFormat.format(new Date(selected.end))} ({timezone})</p></div>
        <button type="button" disabled={submitting} className={`shrink-0 ${button}`} onClick={() => { setStep("time"); setToken(initialToken) }}>Change time</button>
      </div>
      <fieldset disabled={submitting} className="min-w-0 space-y-4">
        <legend className="sr-only">Contact details</legend>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor={`${id}-name`} className={label}>Name</label>
          <input id={`${id}-name`} name="name" autoComplete="name" required maxLength={100} placeholder="Jane Reyes" value={name}
            onChange={(event) => setName(event.target.value)} onBlur={() => markTouched("name")}
            aria-invalid={!!fieldError("name")} aria-describedby={fieldError("name") ? `${id}-name-error` : undefined} className={input} />
          {fieldError("name") && <p id={`${id}-name-error`} className="text-sm text-red-600 dark:text-red-400">{fieldError("name")}</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor={`${id}-email`} className={label}>Email</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} placeholder="jane@company.com" value={email}
            onChange={(event) => setEmail(event.target.value)} onBlur={() => markTouched("email")}
            aria-invalid={!!fieldError("email")} aria-describedby={fieldError("email") ? `${id}-email-error` : undefined} className={input} />
          {fieldError("email") && <p id={`${id}-email-error`} className="text-sm text-red-600 dark:text-red-400">{fieldError("email")}</p>}
        </div>
        </div>
        <fieldset className="space-y-2">
          <legend className={`${label} mb-2`}>Which AI do you use today?</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {AI_TOOLS.map((value) => <button key={value} type="button" aria-pressed={aiTool === value}
              onClick={() => { setAiTool(value); markTouched("aiTool") }}
              className={`${button} ${aiTool === value ? "bg-ink text-surface hover:bg-ink/90" : ""}`}>{AI_TOOL_LABELS[value]}</button>)}
          </div>
          {fieldError("aiTool") && <p className="text-sm text-red-600 dark:text-red-400">{fieldError("aiTool")}</p>}
        </fieldset>
        <div className="space-y-2">
          <label htmlFor={`${id}-note`} className={label}>What should it do for you?</label>
          <textarea id={`${id}-note`} name="note" rows={3} required maxLength={2000}
            placeholder="Example: tell me every Monday which invoices are late" value={note}
            onChange={(event) => setNote(event.target.value)} onBlur={() => markTouched("note")}
            aria-invalid={!!fieldError("note")} aria-describedby={fieldError("note") ? `${id}-note-error` : undefined} className={`${input} resize-y`} />
          {fieldError("note") && <p id={`${id}-note-error`} className="text-sm text-red-600 dark:text-red-400">{fieldError("note")}</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor={`${id}-org`} className={label}>Website <span className="font-normal normal-case tracking-normal text-ink-muted">(optional)</span></label>
          <input id={`${id}-org`} name="org" autoComplete="url" maxLength={120} placeholder="yourcompany.com" value={org}
            onChange={(event) => setOrg(event.target.value)} className={input} />
        </div>
        <div aria-hidden="true" className="fixed -left-[10000px] top-0 h-px w-px overflow-hidden"><label htmlFor={`${id}-company`}>Reference code</label><input id={`${id}-company`} name="company" tabIndex={-1} autoComplete="off" maxLength={200} value={company} onChange={(event) => setCompany(event.target.value)} /></div>
      </fieldset>
      <Verification onToken={setToken} resetVersion={resetVersion} />
      <button type="submit" disabled={submitting || !token} className={`${button} ${label} w-full bg-ink text-surface hover:bg-ink/90`}>{submitting ? "Booking…" : "Book my call"}</button>
      <p className="text-xs text-ink-muted">Your details are used only for this call. No newsletter.</p>
      {sitekey && !token && <p className="text-sm text-ink-muted" role="status">Complete verification to confirm your booking.</p>}
    </form>}
    {step === "done" && <div className="space-y-4">
      {selected && <p className="text-lg font-semibold">{fullDate.format(new Date(selected.start))}, {timeFormat.format(new Date(selected.start))} ({timezone})</p>}
      <div className="border-t border-line/20 pt-4">
        <p className={`${label} mb-3`}>Before we talk</p>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-ink-muted">
          <li>Accept the calendar invite. If it is missing, check your spam folder.</li>
          <li>Write down three questions you ask about your business each week.</li>
          <li>List the apps where the answers live. Do not send me any passwords.</li>
        </ol>
      </div>
      <button type="button" className={button} onClick={() => onOpenChange(false)}>Done</button>
    </div>}
  </>

  if (mobile) return <Drawer open={open} onOpenChange={onOpenChange} autoFocus>
    <DrawerContent onCloseAutoFocus={onCloseAutoFocus} className="border-line/30 bg-surface text-ink">
      <DrawerClose className={`absolute right-4 top-3 min-h-11 px-2 text-sm ${focus}`} aria-label="Close booking">Close</DrawerClose>
      <div className="min-h-0 overflow-y-auto overscroll-contain px-4 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div className="space-y-4">{content}</div>
      </div>
    </DrawerContent>
  </Drawer>
  return <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent onCloseAutoFocus={onCloseAutoFocus} className="max-h-[90dvh] overflow-y-auto rounded-sm border-line/30 bg-surface text-ink sm:max-w-xl">{content}</DialogContent>
  </Dialog>
}
