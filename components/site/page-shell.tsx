import type { ReactNode } from "react"
import { BookButton } from "@/components/site/book-button"
import { NextSlots } from "@/components/site/next-slots"
import { DISCLOSURE } from "@/lib/work"

export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="mx-auto max-w-7xl px-6 pb-14 pt-36 md:pt-44">
      <h1 className="max-w-4xl text-balance text-4xl font-black leading-[0.98] tracking-tighter sm:text-5xl md:text-7xl">{title}</h1>
      {children && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted md:text-xl">{children}</div>}
    </header>
  )
}

export function Disclosure({ className = "" }: { className?: string }) {
  return <p className={`max-w-2xl text-sm leading-relaxed text-ink-muted ${className}`}>{DISCLOSURE}</p>
}

export function ClosingCta({ source, title = "Bring three questions you ask every week.", children }: { source: string; title?: string; children?: ReactNode }) {
  return (
    <section id="book" className="scroll-mt-20 bg-surface-alt px-6 py-16 text-ink md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="text-balance text-4xl font-black leading-[0.98] tracking-tighter md:text-6xl">{title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">{children ?? "In 30 minutes we check if your AI can answer them, what it needs, and if you need me at all. It's free, and there is no sales team."}</p>
        </div>
        <div className="flex flex-col items-start gap-8 lg:col-span-5">
          <NextSlots source={`${source}_slot`} />
          <BookButton source={source} />
        </div>
      </div>
    </section>
  )
}
