"use client"

import { useEffect, useRef, useState } from "react"
import { track } from "@vercel/analytics"
import Link from "next/link"
import { BookButton } from "@/components/site/book-button"
import { checkQuestions, result, type Answers } from "@/lib/check"
import { focusRing, ghostButton, label, primaryButton } from "@/lib/site"

export function Check() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)
  const done = step >= checkQuestions.length

  useEffect(() => { if (moved.current) heading.current?.focus() }, [step])

  function go(next: number) {
    moved.current = true
    if (step === 0 && next === 1) track("check_started")
    if (next === checkQuestions.length) track("check_completed")
    setStep(next)
    window.scrollTo({ top: 0 })
  }

  const shell = "mx-auto flex min-h-svh max-w-4xl flex-col justify-center px-6 pb-20 pt-32"

  if (done) {
    const outcome = result(answers)
    return (
      <section className={shell}>
        <h1 ref={heading} tabIndex={-1} className="text-balance text-4xl font-black leading-[0.98] tracking-tighter outline-none md:text-6xl">{outcome.title}</h1>
        <ul className="mt-10 border-t border-line/20 text-lg leading-relaxed">{outcome.points.map((point) => <li key={point} className="border-b border-line/20 py-4">{point}</li>)}</ul>
        <p className="mt-8 max-w-2xl text-lg text-ink-muted">Want to test this on your own business? Your answers go into the booking form, so you don&apos;t have to type them again.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <BookButton source="check_result" service={outcome.service} prefill={{ note: outcome.note, aiTool: outcome.aiTool }} />
          <Link href="/guides" className={ghostButton}>Do it myself with a guide</Link>
        </div>
        <button type="button" onClick={() => { setAnswers({}); go(0) }} className={`mt-8 w-fit cursor-pointer py-2 text-sm underline underline-offset-4 ${focusRing}`}>Start again</button>
      </section>
    )
  }

  const question = checkQuestions[step]
  const value = answers[question.id]
  const picked = (id: string) => Array.isArray(value) ? value.includes(id) : value === id
  function choose(id: string) {
    if (!question.multi) {
      setAnswers({ ...answers, [question.id]: id })
      go(step + 1)
      return
    }
    const list = Array.isArray(value) ? value : []
    setAnswers({ ...answers, [question.id]: list.includes(id) ? list.filter((item) => item !== id) : [...list, id] })
  }

  return (
    <section className={shell}>
      {step === 0 && <p className="mb-10 max-w-xl text-lg text-ink-muted">Six questions, no email needed. You see the result at once, and nothing is saved unless you book.</p>}
      <div className="mb-10">
        <p className={`${label} mb-3 text-ink-muted`}>Question {step + 1} of {checkQuestions.length}</p>
        <div className="flex gap-1.5" aria-hidden="true">{checkQuestions.map((item, i) => <span key={item.id} className={`h-1.5 flex-1 ${i <= step ? "bg-ink" : "bg-ink/20"}`} />)}</div>
      </div>
      <h1 ref={heading} tabIndex={-1} className="text-balance text-4xl font-black leading-[0.98] tracking-tighter outline-none md:text-6xl">{question.q}</h1>
      {question.hint && <p className="mt-3 text-lg text-ink-muted">{question.hint}</p>}
      <div role="group" aria-label={question.q} className="mt-10 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {question.options.map((option) => (
          <button key={option.id} type="button" aria-pressed={picked(option.id)} onClick={() => choose(option.id)}
            className={`min-h-16 cursor-pointer rounded-sm border border-line/30 px-5 py-4 text-left text-lg font-semibold leading-snug transition-colors ${picked(option.id) ? "bg-ink text-surface" : "hover:bg-ink/10"} ${focusRing}`}>{option.name}</button>
        ))}
      </div>
      <div className="mt-8 flex min-h-12 items-center gap-3">
        {step > 0 && <button type="button" onClick={() => go(step - 1)} className={`${ghostButton} cursor-pointer`}>Back</button>}
        {question.multi && <button type="button" disabled={!Array.isArray(value) || !value.length} onClick={() => go(step + 1)} className={`${primaryButton} disabled:cursor-not-allowed disabled:opacity-40`}>Next</button>}
      </div>
    </section>
  )
}
