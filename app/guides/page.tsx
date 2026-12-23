import type { Metadata } from "next"
import Link from "next/link"
import { ClosingCta, PageHead } from "@/components/site/page-shell"
import { guides } from "@/lib/guides"
import { focusRing } from "@/lib/site"

export const metadata: Metadata = {
  title: "Guides", description: "Short, sourced guides to connect ChatGPT and Claude to the apps a small business already uses.", alternates: { canonical: "/guides" },
}

export default function GuidesPage() {
  return (
    <>
      <PageHead title="Do it yourself, safely.">Short guides, checked against the official pages. If you can finish the job with one of these, you don&apos;t need me.</PageHead>
      <ul className="mx-auto max-w-7xl px-6 pb-28">
        {guides.map((guide) => (
          <li key={guide.slug} className="border-t border-line/20 last:border-b">
            <Link href={`/guides/${guide.slug}`} className={`grid grid-cols-1 gap-3 py-9 hover:opacity-70 lg:grid-cols-2 lg:gap-10 ${focusRing}`}>
              <h2 className="text-2xl font-black tracking-tighter md:text-4xl">{guide.title}</h2><p className="text-lg text-ink-muted">{guide.description}</p>
            </Link>
          </li>
        ))}
      </ul>
      <ClosingCta source="guides" />
    </>
  )
}
