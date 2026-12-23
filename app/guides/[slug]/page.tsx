import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ClosingCta, PageHead } from "@/components/site/page-shell"
import { guides } from "@/lib/guides"
import { focusRing, SITE } from "@/lib/site"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = guides.find((item) => item.slug === slug)
  return guide ? { title: guide.title, description: guide.description, alternates: { canonical: `/guides/${slug}` }, openGraph: { type: "article", title: guide.title, description: guide.description, url: `/guides/${slug}` } } : {}
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const guide = guides.find((item) => item.slug === slug)
  if (!guide) notFound()
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: guide.title, description: guide.description, dateModified: guide.checked, datePublished: guide.checked,
    author: { "@type": "Person", "@id": `${SITE}/#person`, name: "Rommel Vincent Monterde", url: SITE }, mainEntityOfPage: `${SITE}/guides/${slug}`,
  }
  const checked = new Date(`${guide.checked}T00:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article>
        <PageHead title={guide.h1}><p>By Mel Monterde. Checked against the official pages on {checked}.</p></PageHead>
        <div className="mx-auto max-w-7xl px-6 pb-28">
          <p className="max-w-3xl border-y border-line/30 py-8 text-2xl font-semibold leading-snug tracking-tight">{guide.answer}</p>
          <div className="max-w-3xl text-lg leading-relaxed">
            {guide.sections.map((section) => (
              <section key={section.h} className="mt-14">
                <h2 className="mb-5 text-3xl font-black tracking-tighter">{section.h}</h2>
                {section.p?.map((text) => <p key={text} className="mb-4">{text}</p>)}
                {section.ol && <ol className="list-decimal space-y-3 pl-6 marker:font-bold">{section.ol.map((text) => <li key={text} className="pl-2">{text}</li>)}</ol>}
                {section.ul && <ul className="list-disc space-y-3 pl-6">{section.ul.map((text) => <li key={text} className="pl-2">{text}</li>)}</ul>}
                {section.table && (
                  <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={section.h}>
                    <table className="w-full min-w-[520px] border-collapse text-left text-base">
                      <thead><tr>{section.table.head.map((cell, i) => <th key={i} scope="col" className="border-b-2 border-line/60 py-3 pr-5 font-bold">{cell || <span className="sr-only">Topic</span>}</th>)}</tr></thead>
                      <tbody>{section.table.rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i} className={`border-b border-line/20 py-4 pr-5 align-top ${i === 0 && section.table!.head.length > 2 ? "font-semibold" : ""}`}>{cell}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
            <section className="mt-14 text-base">
              <h2 className="mb-3 text-xl font-black tracking-tight">Sources</h2>
              <ul className="space-y-2">{guide.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-4 ${focusRing}`}>{source.name}</a></li>)}</ul>
              <p className="mt-4 text-ink-muted">These products change often. If a step looks different, trust the official page.</p>
            </section>
          </div>
        </div>
      </article>
      <ClosingCta source="guide" title="Stuck, or want it done with you?" />
    </>
  )
}
