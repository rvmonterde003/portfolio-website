import type { Metadata } from "next"
import Script from "next/script"
import { BookButton } from "@/components/site/book-button"
import { PageHead } from "@/components/site/page-shell"
import { LINKEDIN } from "@/lib/site"

export const metadata: Metadata = { title: "Send a message", description: "Send Mel Monterde a message about your business and your AI.", alternates: { canonical: "/contact" } }

export default function ContactPage() {
  return (
    <>
      <PageHead title="Not ready for a call? Write to me.">Say what your business does, which AI you use, and what you want it to do. Please don&apos;t send passwords or customer data.</PageHead>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pb-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Script src="https://elfsightcdn.com/platform.js" strategy="afterInteractive" />
          <div className="elfsight-app-62167af8-ce02-462f-82a8-df7b61938922" data-elfsight-app-lazy />
          <p className="mt-6 text-sm text-ink-muted">I use your details only to reply to you. I never sell or share them. If the form doesn&apos;t load, message me on <a className="underline underline-offset-4" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>.</p>
        </div>
        <div className="lg:col-span-5"><h2 className="mb-4 text-3xl font-black tracking-tighter">A call is faster.</h2><p className="mb-6 text-lg text-ink-muted">Thirty minutes, free. You pick the time.</p><BookButton source="contact" /></div>
      </div>
    </>
  )
}
