import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { BookButton } from "@/components/site/book-button"
import { CaseVisual } from "@/components/site/case-visual"
import { HeroVisual } from "@/components/site/hero-visual"
import { ClosingCta, Disclosure } from "@/components/site/page-shell"
import { Price } from "@/components/site/price"
import { Shift } from "@/components/site/shift"
import { builds, defaults, DESCRIPTION, faqs, focusRing, gap, ghostButton, label, LINKEDIN, packages, questions, SITE, steps, X_URL } from "@/lib/site"
import { professional } from "@/lib/work"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const address = { "@type": "PostalAddress", addressLocality: "Cebu City", addressCountry: "PH" }
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person", "@id": `${SITE}/#person`, name: "Rommel Vincent Monterde", alternateName: ["Mel Monterde", "Rommel Monterde"],
      jobTitle: "AI Consultant", url: SITE, address, sameAs: [LINKEDIN, X_URL],
      knowsAbout: ["ChatGPT for business", "Claude for business", "AI connectors", "Model Context Protocol", "Agent Skills", "AI consulting for small business"],
    },
    {
      "@type": "ProfessionalService", "@id": `${SITE}/#service`, name: "Monterde Systems", description: DESCRIPTION, url: SITE,
      image: `${SITE}/images/logo.png`, founder: { "@id": `${SITE}/#person` }, areaServed: "Worldwide", address,
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: packages.map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: item.name, description: item.desc } })) },
    },
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: "Monterde Systems" },
  ],
}

const h2 = "text-balance text-4xl font-black leading-[0.98] tracking-tighter md:text-6xl"
const wrap = "mx-auto max-w-7xl"
const textLink = `inline-flex items-center gap-2 py-2 ${label} underline-offset-4 hover:underline ${focusRing}`

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <section className="overflow-hidden px-6 pb-16 pt-32 lg:flex lg:min-h-svh lg:items-center lg:pt-24">
        <div className={`${wrap} grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <h1 className="text-balance text-5xl font-black leading-[0.93] tracking-tighter sm:text-6xl md:text-7xl xl:text-[5.5rem]">You don&apos;t need another app.</h1>
            <p className="mt-6 max-w-xl text-xl leading-snug text-ink-muted md:text-2xl">
              I connect the ChatGPT or Claude you already use to the tools you already run, and teach it how your business works.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <BookButton source="hero" />
              <Link href="/check" className={ghostButton}>Take the 2-minute check</Link>
            </div>
            <p className="mt-7 text-sm text-ink-muted">
              Free call with me, <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={`font-semibold text-ink underline underline-offset-4 ${focusRing}`}>Mel Monterde</a>. I design and build AI systems for businesses.
            </p>
          </div>
          <div className="lg:col-span-5"><HeroVisual /></div>
        </div>
      </section>

      <section className="bg-surface-contrast px-6 py-16 text-ink-contrast md:py-32">
        <div className={`${wrap} rise grid grid-cols-1 items-center gap-12 lg:grid-cols-2`}>
          <div>
            <p className="text-[7rem] font-black leading-[0.8] tracking-tighter sm:text-[11rem] lg:text-[14rem]">14%</p>
            <h2 className="mt-8 max-w-lg text-2xl font-bold leading-tight tracking-tight md:text-3xl">Three in four small business owners already use AI. Only 14% have it in their core operations.</h2>
            <p className="mt-4 text-lg opacity-80">That gap is what I fix.</p>
            <p className="mt-6 max-w-md text-sm leading-relaxed opacity-70">{gap.sample} <a href={gap.source} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-4 ${focusRing}`}>Source: Fortune, 2026</a></p>
          </div>
          <div role="img" aria-label="100 squares, 14 of them filled" className="grid grid-cols-10 gap-2 sm:gap-3">
            {Array.from({ length: 100 }, (_, i) => <span key={i} className={`aspect-square border border-ink-contrast/30 ${i < 14 ? "bg-ink-contrast" : ""}`} />)}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-32">
        <div className={wrap}>
          <h2 className={`${h2} max-w-4xl`}>Your AI is smart. It just doesn&apos;t know your business.</h2>
          <p className="mb-14 mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">The usual fix was to build around it: a server, a dashboard, one more chatbot, then someone to maintain it all. Most small businesses don&apos;t need that now.</p>
          <Shift />
        </div>
      </section>

      <section className="bg-surface-alt px-6 py-16 md:py-32">
        <div className={wrap}>
          <h2 className={`${h2} max-w-3xl`}>Ask for the number. Get the number.</h2>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted">Examples of what owners ask once the apps are connected and the rules are written down.</p>
          <ul className="mt-14 border-t border-line/20">
            {questions.map((item) => (
              <li key={item.q} className="grid grid-cols-1 gap-4 border-b border-line/20 py-8 lg:grid-cols-12 lg:gap-10">
                <p className="text-balance text-2xl font-bold leading-tight tracking-tight lg:col-span-6 lg:text-3xl">&ldquo;{item.q}&rdquo;</p>
                <div className="text-base leading-relaxed lg:col-span-6"><p>{item.back}</p><p className="mt-2 text-sm text-ink-muted">Reads: {item.reads}</p></div>
              </li>
            ))}
          </ul>
          <div className="mt-12"><BookButton source="questions">Ask me yours on a call</BookButton></div>
        </div>
      </section>

      <section id="how" className="scroll-mt-20 bg-surface-contrast px-6 py-16 text-ink-contrast md:py-32">
        <div className={wrap}>
          <h2 className={h2}>Anyone can click Connect.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed opacity-80">A connector gives your AI the data. It doesn&apos;t say what a good week looks like, who gets a discount, or when to stop and ask you. That is the part you hire me for.</p>
          <ol className="mt-14 grid grid-cols-1 gap-px border border-ink-contrast/20 bg-ink-contrast/20 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const main = step.title === "Teach"
              return (
                <li key={step.title} className={`flex flex-col p-8 ${main ? "bg-ink-contrast text-surface-contrast" : "bg-surface-contrast"}`}>
                  <h3 className="text-3xl font-black tracking-tighter">{step.title}</h3>
                  <p className="mt-4 grow leading-relaxed">{step.desc}</p>
                  <p className="mt-8 border-t border-current pt-4 text-sm font-semibold">{step.get}</p>
                </li>
              )
            })}
          </ol>
          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="text-3xl font-black leading-tight tracking-tighter md:text-4xl">Before you rely on it, it takes a test.</h3>
              <p className="mt-4 leading-relaxed opacity-80">We write about 20 real questions from your business, with the correct answers. Your AI has to get them right before handover. We run the same test again after each change.</p>
            </div>
            <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7">
              {defaults.map((item) => <div key={item.title} className="border-t border-ink-contrast/30 pt-4"><dt className="text-lg font-bold">{item.title}</dt><dd className="mt-1 leading-relaxed opacity-80">{item.desc}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-20 px-6 py-16 md:py-32">
        <div className={wrap}>
          <h2 className={`${h2} max-w-4xl`}>Systems I&apos;ve Designed and Built</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">Selected systems I helped design, lead, and build. These projects shaped how I approach AI implementation, business operations, and automation today.</p>
          <div className="mt-16 space-y-20">
            {professional.slice(0, 3).map((project, i) => (
              <article key={project.slug} className="rise grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <p className="text-ink-muted">{project.who}</p>
                  <h3 className="mt-1 text-3xl font-black tracking-tighter md:text-5xl">{project.name}</h3>
                  <p className="mt-5 text-xl leading-snug">{project.line}</p>
                  <p className="mt-4 leading-relaxed text-ink-muted">{project.lesson}</p>
                  <Link href={`/work/${project.slug}`} className={`${textLink} mt-6`}>Read the case study<span className="sr-only">: {project.name}</span> <ArrowRight size={14} /></Link>
                </div>
                <CaseVisual kind={project.visual} />
              </article>
            ))}
          </div>
          <Link href="/work" className={`${ghostButton} mt-16`}>All work</Link>
          <Disclosure className="mt-12" />
        </div>
      </section>

      <section className="bg-surface-alt px-6 py-16 md:py-32">
        <div className={`${wrap} grid grid-cols-1 gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <h2 className={h2}>Sometimes you do need software.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">If you need one of these, I will tell you, and I will build it. If you don&apos;t, I will tell you that too.</p>
            <div className="mt-8"><BookButton source="custom_build" service="build" className={ghostButton}>Talk about a custom build</BookButton></div>
          </div>
          <ul className="border-t border-line/20 lg:col-span-7">
            {builds.map((row) => (
              <li key={row.need} className="grid grid-cols-1 gap-1 border-b border-line/20 py-5 sm:grid-cols-2 sm:gap-8">
                <div><p className="text-lg font-bold tracking-tight">{row.need}</p><p className="text-ink-muted">{row.why}</p></div>
                <p className="font-semibold sm:pt-0.5">{row.use}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-20 px-6 py-16 md:py-32">
        <div className={wrap}>
          <h2 className={h2}>Start small.</h2>
          <div className="mt-14 grid grid-cols-1 gap-px border border-line/20 bg-ink/20 lg:grid-cols-3">
            {packages.map((item) => (
              <article key={item.id} className="flex flex-col bg-surface p-8">
                <h3 className="text-3xl font-black tracking-tighter">{item.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">{item.desc}</p>
                <ul className="my-8 grow space-y-3">{item.items.map((line) => <li key={line} className="border-t border-line/15 pt-3">{line}</li>)}</ul>
                <Price {...item.price} />
                <BookButton source={`package_${item.id}`} service={item.id} className={`${ghostButton} mt-6 w-full cursor-pointer`}>Talk about {item.name.toLowerCase()}</BookButton>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 bg-surface-contrast px-6 py-16 text-ink-contrast md:py-32">
        <div className={`${wrap} grid grid-cols-1 gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Image src="/images/logo.png" alt="" width={120} height={120} className="invert" />
          </div>
          <div className="lg:col-span-8">
            <h2 className={h2}>You work with me. Not a sales team.</h2>
            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed opacity-85">
              <p>I&apos;m Rommel Vincent Monterde. Most people call me Mel. I live in Cebu, Philippines.</p>
              <p>I lead AI projects from the first conversation to the handover. I work directly with business owners, design the technical solution, and stay close to the build until it works.</p>
              <p>After enough custom builds, I saw the same thing again and again. The owner already had an AI they liked. It needed the business explained to it, not another app next to it. So that is what I do here.</p>
              <p>I keep my client list small. You always talk to the person who does the job.</p>
            </div>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-8`}>My LinkedIn profile <ArrowRight size={14} /></a>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 px-6 py-16 md:py-32">
        <div className={`${wrap} grid grid-cols-1 gap-10 lg:grid-cols-12`}>
          <h2 className={`${h2} lg:col-span-4`}>Fair questions.</h2>
          <Accordion type="single" collapsible defaultValue="faq-0" className="border-t border-line/20 lg:col-span-8">
            {faqs.map((item, i) => (
              <AccordionItem key={item.q} value={`faq-${i}`} className="border-line/20">
                <AccordionTrigger className="py-6 text-lg font-bold tracking-tight hover:no-underline md:text-xl">{item.q}</AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-6 text-base leading-relaxed text-ink-muted">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <ClosingCta source="closing" />
    </>
  )
}
