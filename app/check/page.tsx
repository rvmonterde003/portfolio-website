import type { Metadata } from "next"
import { Check } from "@/components/site/check"

export const metadata: Metadata = {
  title: "2-minute check: is your business ready for AI?",
  description: "Six questions. Find out if the ChatGPT or Claude you already use can do the job, or if you need real software. No email needed.",
  alternates: { canonical: "/check" },
}

export default function CheckPage() { return <Check /> }
