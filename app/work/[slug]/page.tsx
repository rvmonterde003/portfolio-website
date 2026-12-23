import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { CaseVisual } from "@/components/site/case-visual"
import { ClosingCta, Disclosure, PageHead } from "@/components/site/page-shell"
import { focusRing } from "@/lib/site"
import { professional, projects } from "@/lib/work"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  return project ? { title: `${project.name}, ${project.who.charAt(0).toLowerCase() + project.who.slice(1)}`, description: project.line, alternates: { canonical: `/work/${slug}` }, openGraph: { type: "article", siteName: "Monterde Systems", title: project.name, description: project.line, images: ["/opengraph-image"] }, twitter: { card: "summary_large_image", creator: "@vinxx_mntrd", title: project.name, description: project.line, images: ["/twitter-image"] } } : {}
}

const h2 = "text-2xl font-black tracking-tighter md:text-3xl"

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) notFound()
  const work = project.kind === "professional"
  // Professional case studies lead to each other. A personal project leads back to the first of them.
  const next = professional[(professional.indexOf(project) + 1) % professional.length]
  const list = (lines: string[]) => <ul className="mt-4 space-y-3">{lines.map((line) => <li key={line} className="border-t border-line/20 pt-3">{line}</li>)}</ul>
  return (
    <>
      <PageHead title={project.name}>{project.line}</PageHead>
      <div className="mx-auto max-w-7xl px-6 pb-24">
        <CaseVisual kind={project.visual} />
        <dl className="mt-px grid grid-cols-2 gap-px border border-line/20 bg-ink/20 lg:grid-cols-4">
          {[[work ? "Industry" : "Personal project", project.industry], ["My role", project.role], ...project.facts.map((fact) => [fact.label, fact.value])].map(([term, detail]) => (
            <div key={term} className="bg-surface p-5"><dt className="text-sm text-ink-muted">{term}</dt><dd className="mt-1 text-lg font-bold leading-tight tracking-tight">{detail}</dd></div>
          ))}
        </dl>
        <div className="mt-16 grid grid-cols-1 gap-x-16 gap-y-12 text-lg leading-relaxed lg:grid-cols-2">
          <section><h2 className={h2}>The challenge</h2><p className="mt-4">{project.challenge}</p></section>
          <section>
            <h2 className={h2}>{work ? "My contribution" : "What I built"}</h2>
            {list(project.contribution)}
            {project.team && <p className="mt-5 text-base text-ink-muted">{project.team}</p>}
          </section>
          <section><h2 className={h2}>The approach</h2><p className="mt-4">{project.approach}</p></section>
          <section><h2 className={h2}>Key decisions</h2>{list(project.decisions)}</section>
          <section><h2 className={h2}>What the AI can&apos;t do</h2><p className="mt-4">{project.guard}</p></section>
          <section><h2 className={h2}>What it makes possible</h2><p className="mt-4">{project.delivered}</p></section>
          <section className="lg:col-span-2"><h2 className={h2}>What it taught me</h2><p className="mt-4 max-w-4xl text-balance text-2xl font-bold leading-tight tracking-tight md:text-4xl">{project.lesson}</p></section>
        </div>
        {work && <Disclosure className="mt-16" />}
        <Link href={`/work/${next.slug}`} className={`mt-20 flex items-center justify-between border-y border-line/20 py-8 text-2xl font-black tracking-tighter hover:opacity-70 md:text-4xl ${focusRing}`}>Next: {next.name}<ArrowRight className="shrink-0" aria-hidden="true" /></Link>
      </div>
      <ClosingCta source={`work_${project.visual}`} title="Do you have a problem like this?">You may not need a full build like this one. On the call we check if the AI you already have can do most of it.</ClosingCta>
    </>
  )
}
