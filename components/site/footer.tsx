import Link from "next/link"
import { guides } from "@/lib/guides"
import { focusRing, label, LINKEDIN, X_URL } from "@/lib/site"

const link = `w-fit py-1 hover:underline underline-offset-4 ${focusRing}`

export function Footer() {
  return (
    <footer className="bg-surface-contrast px-6 py-20 text-ink-contrast">
      <div className="mx-auto max-w-7xl">
        <p className="text-5xl font-black leading-[0.95] tracking-tighter md:text-8xl">Connect. Teach.<br />Schedule. Improve.</p>
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-ink-contrast/20 pt-10 sm:grid-cols-3">
          <nav aria-label="Pages" className="flex flex-col gap-1">
            <p className={`${label} mb-2 opacity-70`}>Pages</p>
            <Link className={link} href="/work">Work</Link>
            <Link className={link} href="/check">2-minute check</Link>
            <Link className={link} href="/contact">Send a message</Link>
          </nav>
          <nav aria-label="Guides" className="flex flex-col gap-1">
            <p className={`${label} mb-2 opacity-70`}>Guides</p>
            {guides.map((guide) => <Link key={guide.slug} className={link} href={`/guides/${guide.slug}`}>{guide.title}</Link>)}
          </nav>
          <div className="flex flex-col gap-1">
            <p className={`${label} mb-2 opacity-70`}>Find me</p>
            <a className={link} href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className={link} href={X_URL} target="_blank" rel="noopener noreferrer">X</a>
            <p className="mt-2 text-sm opacity-70">Cebu, Philippines. Available to businesses in the US and worldwide.</p>
          </div>
        </div>
        <p className="mt-14 text-sm opacity-70">© {new Date().getFullYear()} Monterde Systems, Rommel Vincent Monterde. An independent consultant. Not affiliated with OpenAI, Anthropic, Google or Shopify.</p>
      </div>
    </footer>
  )
}
