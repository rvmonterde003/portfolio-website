export type Visual = "sphere" | "confirm" | "wave" | "review" | "lanes"
export type Project = {
  slug: string; kind: "professional" | "personal"; name: string; who: string; industry: string; visual: Visual
  line: string; challenge: string; role: string; contribution: string[]; team?: string
  approach: string; decisions: string[]; guard: string; delivered: string; lesson: string
  facts: { value: string; label: string }[]
}

// This repository is public. Keep client names, client figures and client-specific detail out of
// every file here, comments included. Describe the engineering principle, not the installation.
export const projects: Project[] = [
  {
    slug: "enterprise-knowledge-assistant", kind: "professional", name: "Enterprise Knowledge Assistant",
    who: "Business coaching company", industry: "Business coaching", visual: "sphere",
    line: "One place where a team asks the business a question and gets an answer from its own records.",
    challenge: "The company's knowledge lived in many tools. To answer one question, someone had to know which tool to open, and which version to trust.",
    role: "Lead developer",
    contribution: [
      "Designed the architecture and wrote the application",
      "Built the retrieval layer that finds the right records for each question",
      "Built the role-based access rules and the server checks behind them",
      "Built an MCP connector, so approved AI assistants can use the same knowledge",
    ],
    team: "I was the main developer. The business owned the content and decided who may see what.",
    approach: "This is retrieval-augmented generation. The system finds the relevant records first, and the model writes its answer from those records. People ask in plain language, in a chat or from their own AI assistant, and both go through one shared layer.",
    decisions: [
      "One permission model for the chat and the connector, so there is no side door",
      "Permissions are checked before retrieval, so the model works only from records that the person may read",
      "Official documents rank above older versions, because a fluent answer from an old document is still wrong",
    ],
    guard: "It can't give itself access. The rules run on the server, outside of the model, so a clever prompt does not change them. It works from the records that it finds, and it is told to name its source.",
    delivered: "Unified business knowledge with natural language search. People ask one question in one place, and each person's answer respects their role.",
    lesson: "Connecting the data was the quick part. Deciding who may see what took the real work.",
    facts: [{ value: "Before retrieval", label: "Permission check" }, { value: "Retrieval first", label: "How it answers" }],
  },
  {
    slug: "ai-sales-platform", kind: "professional", name: "AI-Powered Sales Platform",
    who: "Legal marketing agency", industry: "Legal marketing", visual: "confirm",
    line: "A CRM that an AI assistant can read and prepare work in, while a person approves what goes out.",
    challenge: "Sales information was spread over separate tools. The team wanted to run sales by asking an AI assistant, without giving it a free hand with prospects.",
    role: "Lead developer",
    contribution: [
      "Designed the system and wrote most of the application code",
      "Built the CRM for contacts, companies, opportunities and activities",
      "Built the MCP tools that let an assistant look things up and prepare changes",
      "Built the approval steps for AI-assisted outreach",
    ],
    team: "I was the main developer. The business owned its sales strategy and the final wording of its messages.",
    approach: "The CRM is the source of truth, and the AI is one more user of it. The assistant works through a fixed set of tools with typed inputs. It never writes to the database directly.",
    decisions: [
      "Looking up and changing are separate abilities, and each role gets only what it needs",
      "The assistant prepares, and a person approves, before anything reaches a prospect",
      "When a check fails, the action stops. It does not guess and continue.",
    ],
    guard: "It can't send on its own authority. It can draft outreach and prepare a change, but the approval lives in the software and not in the prompt.",
    delivered: "A working CRM with AI-assisted sales operations: faster lookups, prepared outreach, and automation that stays under human control.",
    lesson: "An assistant that can act needs a brake that is not another prompt.",
    facts: [{ value: "By role", label: "What the AI may use" }, { value: "A person", label: "Who approves outreach" }],
  },
  {
    slug: "ai-sales-coaching", kind: "professional", name: "AI Sales Coaching Platform",
    who: "Automotive dealership coaching firm", industry: "Automotive dealership coaching", visual: "wave",
    line: "Record a sales conversation, get it assessed against a fixed standard, and see the reason for each result.",
    challenge: "Coaches can't sit in on every conversation. Between visits, it is hard to see who applies the training and who needs help.",
    role: "Lead developer on the first version",
    contribution: [
      "Designed the architecture and led the build",
      "Built recording with live transcription on a phone",
      "Turned the coaching standard into deterministic rules in code",
      "Built the feedback, review and approval screens for coaches",
    ],
    team: "A second developer assisted me. The coaching experts wrote the standard. My part was to turn it into software.",
    approach: "Speech becomes text, and fixed rules assess the text. The language model comes in after that, to explain the result and help with coaching. The same transcript gets the same assessment each time.",
    decisions: [
      "Fixed rules decide the result, so a coach can check it and defend it",
      "The scoring code and the AI coaching code are separate, so a change in one can't move the other",
      "Each result shows the rule behind it, not just a number",
    ],
    guard: "It can't change a result. The AI explains and suggests, the rules decide, and a coach reviews the feedback.",
    delivered: "Coaching that continues between visits, with feedback that people can question because they can see where it came from.",
    lesson: "Let the AI talk about the score. Don't let it invent the score.",
    facts: [{ value: "Fixed rules", label: "What decides the result" }, { value: "The AI", label: "What explains it" }],
  },
  {
    slug: "sales-training-platform", kind: "professional", name: "Sales Training and Certification Platform",
    who: "Sales training organization", industry: "Sales training", visual: "review",
    line: "A learning platform where AI does the first assessment and a person makes the certification decision.",
    challenge: "Training, assessment and call reviews took a lot of manual work in different places. Coaches spent their time on first passes and had less left for coaching.",
    role: "Developer in a team",
    contribution: [
      "Built much of the pipeline that reviews recorded sales calls",
      "Added video to the AI assessment, next to written work",
      "Extended the roles and permissions for members, coaches and staff",
      "Improved the screens that coaches use to review and release results",
    ],
    team: "This was a shared build. Another developer built much of the first version, including the first AI grader, and colleagues built other parts of the platform.",
    approach: "Assessment is multimodal: written work, documents, video and recorded calls. Slow AI jobs run in a separate worker, so the learning platform stays quick.",
    decisions: [
      "The model reports how sure it is, and uncertain work goes to a coach",
      "A result stays hidden from the learner until it is released",
      "The type of file does not change the process: every format ends in the same release step",
    ],
    guard: "It can't certify anyone. The AI gives a first assessment, and a person makes the decision that affects someone's career.",
    delivered: "Learning management, automated first assessments and human-reviewed certification in one platform.",
    lesson: "Automate the first pass. Keep the decision about a person with a person.",
    facts: [{ value: "Text, video, calls", label: "What it can assess" }, { value: "A person", label: "Who certifies" }],
  },
  {
    slug: "eeve-memograph", kind: "personal", name: "Eeve + Memograph", who: "My own AI setup", industry: "My own AI setup", visual: "lanes",
    line: "My own memory and dispatch system. I use it across all of my work, every day.",
    challenge: "AI assistants forget each decision when a session ends. Then you pay for them to learn it again.",
    role: "Designer and developer",
    contribution: [
      "Memograph: a daily journal and a short wiki that my assistants write and read back",
      "Eeve: splits a job, sends the parts to different models at once, and collects the results",
    ],
    approach: "This is AI orchestration on a small scale. One assistant plans, others work in parallel on parts that don't overlap, and what they learn goes into plain text that the next session can read.",
    decisions: [
      "Plain text files instead of a hidden store, so I can read what the AI remembers",
      "Parallel work only when the parts don't touch the same files",
      "A separate review step, because the agent that wrote the work is a poor judge of it",
    ],
    guard: "It can't hide what it knows. Everything is plain text on my own machine. I can read, fix or delete any memory.",
    delivered: "Assistants that start a session with the decisions from the last one, and jobs that run side by side.",
    lesson: "This is where the Teach step comes from. Written knowledge beats a longer prompt.",
    facts: [{ value: "Plain text", label: "Memory I can read" }, { value: "In parallel", label: "How jobs run" }],
  },
]

export const professional = projects.filter((project) => project.kind === "professional")
export const personal = projects.filter((project) => project.kind === "personal")

export const DISCLOSURE =
  "These projects reflect my professional contributions through Prime AI. Client identities and sensitive implementation details have been generalized to respect confidentiality. Demonstrations are illustrative and use synthetic data."
