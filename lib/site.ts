export const SITE = "https://monterdesystems.xyz"
export const LINKEDIN = "https://www.linkedin.com/in/monterderv2001/"
export const X_URL = "https://x.com/vinxx_mntrd"

export const TITLE = "Monterde Systems | Connect your AI to your business"
export const DESCRIPTION =
  "You don't need another app. I connect the ChatGPT or Claude you already use to the tools you already run, and teach it how your business works."

// Shared class strings, so every page speaks with one voice.
export const label = "font-atkinson text-xs uppercase tracking-widest font-bold"
export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
export const primaryButton = `inline-flex min-h-12 items-center justify-center bg-ink px-7 py-4 text-center text-surface ${label} rounded-sm transition-opacity hover:opacity-90 cursor-pointer ${focusRing}`
export const ghostButton = `inline-flex min-h-12 items-center justify-center border border-line/25 px-7 py-4 text-center ${label} rounded-sm transition-colors hover:bg-ink hover:text-surface ${focusRing}`

export const gap = {
  sample: "1,256 owners in the Goldman Sachs small business program, surveyed January to February 2026. They are program members, not all small businesses.",
  source: "https://fortune.com/2026/03/18/small-business-ai-slow-integration-across-operations/",
}

export const steps = [
  { title: "Connect", desc: "Your AI gets read-only access to the apps you choose. Write access comes later, one app at a time.", get: "Your AI can see the business" },
  { title: "Teach", desc: "I write down your products, prices, rules, tone and exceptions in plain documents that you own.", get: "Your AI knows the rules" },
  { title: "Schedule", desc: "Your briefings and checks arrive on time, without a request.", get: "Work shows up by itself" },
  { title: "Improve", desc: "Each month we look at what it got wrong and fix the knowledge behind it.", get: "Fewer wrong answers over time" },
]

export const questions = [
  { q: "Which products sold less than last month, and what changed?", reads: "Shopify, your product notes", back: "A short list with the likely reasons, each one linked to the numbers." },
  { q: "Which invoices are more than 30 days late? Draft the reminders for me to approve.", reads: "Accounting, Gmail, your payment rules", back: "The late list, plus drafts in your tone. Nothing is sent until you approve it." },
  { q: "What do I need to know before my 2 o'clock meeting?", reads: "Calendar, Gmail, your documents", back: "Who they are, what was agreed last time, what is still open." },
  { q: "What will run out of stock in the next two weeks?", reads: "Shopify, your reorder rules", back: "Items at risk, sorted by how soon, checked against your own reorder rules." },
]

export const defaults = [
  { title: "Read-only first", desc: "It can look, not touch. I test that the lock works at the source." },
  { title: "You approve what matters", desc: "A person approves each send, delete and payment." },
  { title: "Reviewed connectors only", desc: "Official connectors, or ones I have checked myself." },
  { title: "A list you can act on", desc: "What is connected, who approved it, and how to switch it off." },
]

export const builds = [
  { need: "A reaction in seconds", why: "Scheduled AI tasks run on a timer, not the moment something happens.", use: "A webhook or workflow" },
  { need: "A bot that talks to your customers", why: "Your own AI works for you, not for the public.", use: "A dedicated support bot" },
  { need: "Many people editing the same records", why: "An AI is not a source of truth.", use: "A database, or the system you have" },
  { need: "Payments with nobody watching", why: "Money should not depend on a guess.", use: "Fixed code, or a person approves" },
  { need: "An app with no connector", why: "Someone has to make the link.", use: "A small custom connector" },
]

// Starting prices, approved by the owner. US dollars for every visitor.
export const packages: { id: "intro" | "setup" | "care" | "build"; name: string; desc: string; items: string[]; price: { amount: string; unit: string } }[] = [
  { id: "intro", name: "Readiness check", desc: "Find out if this is worth doing, before you pay for a setup.", items: ["Your apps, data and risks", "The questions that matter most", "A clear yes or no, in writing"], price: { amount: "$750", unit: "USD" } },
  { id: "setup", name: "Setup", desc: "Connect, teach and schedule, on the AI you already use.", items: ["Access map and business knowledge pack", "Three to five scheduled tasks", "Tested on about 20 of your real questions", "One live training on your real work"], price: { amount: "$1,800", unit: "USD" } },
  { id: "care", name: "Monthly care", desc: "AI tools change every month, and so does your business.", items: ["Wrong answers reviewed and fixed", "Knowledge kept up to date", "New tasks, and an access check"], price: { amount: "$500", unit: "USD a month" } },
]

export const faqs = [
  { q: "Can't I do this myself?", a: "You can connect the apps yourself. The hard part is what to teach it, what to lock, and how to check that the answers are right." },
  { q: "OpenAI and Anthropic offer free help now. Why pay you?", a: "If you only need the apps connected, use the free help. I will tell you so on the call. You pay me for the part after that: your rules in writing, a test on your real questions, and someone who fixes it when it is wrong." },
  { q: "Which AI do you work with?", a: "Claude and ChatGPT. We start with the one you already use." },
  { q: "Do you train a new AI on my data?", a: "No. Your AI reads your data when it needs it. On business plans, OpenAI and Anthropic both say that they do not train on your data by default. We check your plan first." },
  { q: "What if it gives a wrong answer?", a: "It will sometimes. We test it on your real questions first, and you approve the important actions. Each month we fix what it got wrong." },
  { q: "What if I change to a different AI?", a: "Your business knowledge is in plain documents, so it goes with you. The app connections do not move. We connect those again." },
  { q: "Will it work with my apps?", a: "It works with apps that have a connector. I check yours before you pay for a setup." },
]
