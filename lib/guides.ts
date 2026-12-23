export type Guide = {
  slug: string; title: string; h1: string; description: string; answer: string; checked: string
  sections: { h: string; p?: string[]; ol?: string[]; ul?: string[]; table?: { head: string[]; rows: string[][] } }[]
  sources: { name: string; url: string }[]
}

const SHOPIFY = { name: "Shopify Help: connector for Claude", url: "https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/shopify-connector-for-claude" }
const SHOPIFY_ACCESS = { name: "Shopify Help: authorizing access", url: "https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/authorizing-access" }
const GOOGLE = { name: "Claude Help: Google Workspace connectors", url: "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors" }
const GMAIL = { name: "Claude docs: Gmail", url: "https://claude.com/docs/connectors/google/gmail" }
const CLAUDE_TASKS = { name: "Claude docs: scheduled tasks", url: "https://claude.com/docs/cowork/scheduled-tasks" }
const GPT_TASKS = { name: "OpenAI Help: scheduled tasks", url: "https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt" }
const GPT_APPS = { name: "OpenAI Help: connected apps", url: "https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt" }
const GPT_DATA = { name: "OpenAI: business data", url: "https://openai.com/business-data/" }
const CLAUDE_DATA = { name: "Claude privacy: model training", url: "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training" }

export const guides: Guide[] = [
  {
    slug: "connect-claude-to-shopify", checked: "2026-12-23",
    title: "How to connect Claude to Shopify safely",
    h1: "Connect Claude to Shopify, without giving it the keys",
    description: "Install the official Shopify connector for Claude, choose read-only access, and know what it can and cannot change in your store.",
    answer: "Install the Shopify connector from Claude's directory, not from the Shopify App Store. Choose read-only access first. Even with write access, it cannot refund orders or change your payments, taxes or plan.",
    sections: [
      { h: "Set it up", ol: [
        "Use a desktop browser. Shopify recommends one for the setup.",
        "Open the Shopify connector in Claude's connector directory and install it.",
        "Shopify opens your store admin and shows the access that the connector wants. Read each line.",
        "Approve read-only access. You can decline anything you don't want.",
        "Ask a question that you already know the answer to. Compare the two.",
      ] },
      { h: "What it can and can't do", table: { head: ["It can", "It can't, even with write access"], rows: [
        ["Read orders, customers and analytics", "Refund, cancel or capture an order"],
        ["Add and edit products, collections and prices", "Process returns or handle gift cards"],
        ["Manage inventory and discount codes", "Change payments, taxes, domains or your plan"],
        ["Publish a theme after you confirm", "Delete a theme"],
      ] } },
      { h: "Three things that catch people", ul: [
        "To reduce its access later, you must uninstall it and install it again.",
        "Large batches run one item at a time and can stop partway. Check the result in your admin.",
        "It works with one store at a time. After you switch stores, start a new chat.",
      ] },
      { h: "Turn it off", p: ["Uninstall the integration from your Shopify admin. After that, Claude can no longer read or edit the store."] },
      { h: "The part the connector doesn't do", p: ["It gives Claude your data. It does not tell Claude what a good week looks like, which products you never discount, or when to stop and ask. Write those rules down in one document and give it to Claude. That document makes the bigger difference."] },
    ],
    sources: [SHOPIFY, SHOPIFY_ACCESS],
  },
  {
    slug: "connect-claude-to-gmail-google-workspace", checked: "2026-12-23",
    title: "Connect Claude to Gmail and Google Workspace",
    h1: "Connect Claude to Gmail, Calendar and Drive",
    description: "Connect Claude to Google Workspace, fix the \"Access blocked\" message, and set approvals so nothing is sent without you.",
    answer: "Open Connectors in Claude, choose Gmail, Calendar or Drive, and sign in with Google. If Google says \"Access blocked\", your Workspace admin must mark Claude as a trusted app.",
    sections: [
      { h: "Set it up", ol: [
        "On a Team or Enterprise plan, an Owner checks that the connector is on, in Organization settings, then Connectors.",
        "Open the Connectors directory in Claude and select Gmail.",
        "Select Connect and sign in to the Google account that you want it to read.",
        "Do the same for Calendar and Drive if you need them.",
      ] },
      { h: "Fix \"Access blocked\"", p: ["This is a Google Workspace setting, not a Claude fault. Your Google admin does this once:"], ol: [
        "Open admin.google.com.",
        "Go to Security, Access and data control, API controls, then Manage third-party app access.",
        "Add an app, search for Claude, and set it to Trusted.",
        "Wait about 15 minutes, then connect again.",
      ] },
      { h: "What it can do", table: { head: ["App", "Read", "Change"], rows: [
        ["Gmail", "Search and read", "Draft, send, reply, forward, label"],
        ["Calendar", "View events", "Create, update and delete events"],
        ["Drive", "Search and read files", "Upload, share, move or trash, but only files it created"],
      ] } },
      { h: "Keep the approvals on", p: ["Tool permissions start at \"Needs approval\". Leave sending on that setting. \"Always allow\" and Auto mode can let it act without asking you.", "This matters because an email can contain hidden instructions. If your AI reads mail from strangers and can also send mail, a bad message could try to use it. A person who approves each send stops most of that."] },
      { h: "Turn it off", p: ["Open your connectors page, select the Google connector, and select Disconnect. To remove the access fully, also remove Claude at myaccount.google.com/connections."] },
    ],
    sources: [GOOGLE, GMAIL],
  },
  {
    slug: "claude-vs-chatgpt-small-business", checked: "2026-12-23",
    title: "Claude or ChatGPT for a small business?",
    h1: "Claude or ChatGPT for a small business?",
    description: "Compare Claude and ChatGPT on scheduled tasks, app connections and data use, with the limits taken from the official pages.",
    answer: "Start with the one your team already opens every day. Both connect to business apps, both run tasks on a schedule, and neither trains on business-plan data by default. Your written rules matter more than the logo.",
    sections: [
      { h: "The limits that matter", table: { head: ["", "Claude", "ChatGPT"], rows: [
        ["Scheduled tasks", "All paid plans", "All plans. Free runs at most once a day, paid up to once an hour"],
        ["Active tasks", "No number stated", "Free and Go 3, Plus 5, Business 10, Pro 15"],
        ["React to an event", "Not stated on the page", "Some events, on Plus, Pro and Business"],
        ["Approvals", "Actions start at \"Needs approval\"", "Low-risk actions allowed by default. You can choose \"Always ask\""],
        ["Trains on business data", "Not by default, on commercial products", "Not by default, on Business, Enterprise and Edu"],
      ] } },
      { h: "Pick in two minutes", ul: [
        "Your team already uses one of them each day: keep that one.",
        "You need more than ten scheduled tasks on a ChatGPT Business plan: check the task limit first.",
        "One app matters most: test that app's connector with a real question before you pay for seats.",
        "You use a personal plan for company data: move to a business plan first. The data rules are different.",
      ] },
      { h: "When neither is enough", p: ["Neither one is right for reactions in seconds, a public customer bot, or records that many people edit at once. Those jobs still need real software."] },
      { h: "What moves with you if you switch", p: ["Your written business knowledge moves, because it is plain documents. The app connections don't. You sign in to each app again on the new platform."] },
    ],
    sources: [CLAUDE_TASKS, GPT_TASKS, GPT_APPS, GPT_DATA, CLAUDE_DATA],
  },
]
