import type { AiTool } from "@/lib/booking-contract"

export type Answers = { ai?: string; apps?: string[]; team?: string; rules?: string; jobs?: string[]; data?: string }
export type Question = { id: keyof Answers; q: string; hint?: string; multi?: boolean; options: { id: string; name: string }[] }

export const checkQuestions: Question[] = [
  { id: "ai", q: "Which AI do you use for work?", options: [{ id: "claude", name: "Claude" }, { id: "chatgpt", name: "ChatGPT" }, { id: "both", name: "Both" }, { id: "neither", name: "Neither yet" }] },
  { id: "apps", q: "Where does your business live?", hint: "Pick all that apply.", multi: true, options: ["Gmail or Google Drive", "Shopify", "QuickBooks", "Xero", "HubSpot", "Slack", "Notion", "Stripe", "Microsoft 365", "Something else"].map((name) => ({ id: name, name })) },
  { id: "team", q: "How many people would use it?", options: [{ id: "me", name: "Just me" }, { id: "small", name: "2 to 10" }, { id: "mid", name: "11 to 50" }, { id: "big", name: "More than 50" }] },
  { id: "rules", q: "Are your rules written down?", hint: "Prices, discounts, exceptions, who decides what.", options: [{ id: "yes", name: "Yes, in documents" }, { id: "some", name: "Some of them" }, { id: "head", name: "They're in my head" }] },
  { id: "jobs", q: "What do you want it to do?", hint: "Pick all that apply.", multi: true, options: [
    { id: "answers", name: "Answer questions from my own data" }, { id: "briefs", name: "Send me daily or weekly briefs" }, { id: "drafts", name: "Draft emails and quotes for me to approve" },
    { id: "instant", name: "React to orders in seconds" }, { id: "public", name: "Talk to my customers directly" }, { id: "records", name: "Let many people edit shared records" },
  ] },
  { id: "data", q: "Do you handle health, legal or financial client data?", options: [{ id: "no", name: "No" }, { id: "yes", name: "Yes" }, { id: "unsure", name: "Not sure" }] },
]

const BUILD_JOBS: Record<string, string> = {
  instant: "Reacting in seconds needs a webhook or workflow. Scheduled AI tasks run on a timer, not the moment something happens.",
  public: "Talking to customers needs a dedicated support bot. Your own AI should not face the public.",
  records: "Shared records need a database, or the system that you have now. The AI can read it, but it should not be the record.",
}
const names = (id: keyof Answers, values: string[]) => values.map((value) => checkQuestions.find((item) => item.id === id)?.options.find((option) => option.id === value)?.name ?? value)

export function result(answers: Answers) {
  const jobs = answers.jobs ?? []
  const builds = jobs.filter((job) => job in BUILD_JOBS)
  const easy = jobs.filter((job) => !(job in BUILD_JOBS))
  const verdict = answers.data === "yes" ? "review" : builds.length && !easy.length ? "build" : builds.length ? "mixed" : "fit"
  const title = {
    fit: "Good fit. You don't need another app.",
    mixed: "Start with your AI. Build one small thing later.",
    build: "This one needs real software.",
    review: "Possible, but the data rules come first.",
  }[verdict]
  const points: string[] = []
  if (answers.data === "yes") points.push("Your data has extra rules. Before you connect anything, get a specialist to review what an AI tool may read.")
  if (answers.data === "unsure") points.push("Find out if your client data is regulated before you connect the app that holds it.")
  points.push(...builds.map((job) => BUILD_JOBS[job]))
  if (answers.ai === "neither") points.push("Pick one AI and use it for a week on normal work before you connect anything.")
  if (answers.rules === "head") points.push("Your rules are in your head. Writing them down is your biggest win, and you can start today with one page.")
  if (answers.rules === "some") points.push("Some rules are written down. Start with the exceptions, because those cause the wrong answers.")
  if (answers.rules === "yes") points.push("Your rules are already written down. That is the hard part, and you are ahead.")
  if (answers.apps?.includes("Xero")) points.push("Xero's connector for Claude is read-only. That is a safe place to start.")
  if (answers.apps?.includes("Slack") && answers.ai !== "chatgpt") points.push("The Slack connector for Claude needs a Team or Enterprise plan.")
  if (answers.apps?.some((app) => app === "Microsoft 365" || app === "Something else")) points.push("At least one of your apps needs a check first. Not every app has an official connector.")
  if (answers.team === "mid" || answers.team === "big") points.push("With a team this size, decide who may see what before you connect the apps.")
  const note = [
    `From the 2-minute check: ${title}`,
    `Apps: ${(answers.apps ?? []).join(", ")}`, `People: ${names("team", [answers.team ?? ""])[0]}`, `Rules: ${names("rules", [answers.rules ?? ""])[0]}`,
    `Wants: ${names("jobs", jobs).join("; ")}`, `Regulated data: ${names("data", [answers.data ?? ""])[0]}`,
  ].join("\n")
  return { verdict, title, points, note, aiTool: answers.ai as AiTool | undefined, service: verdict === "build" ? "build" : "setup" }
}
