import { FooterSection } from "@/components/layout/sections/footer";
import { AGENT_SKILLS, A2A_ENDPOINT, A2A_PROTOCOL_VERSION, AGENT_VERSION } from "@/lib/agents/a2a";
import { COUNSELLING_WHATSAPP_URL } from "@/lib/delivery-model";
import { createPageMetadata, SITE_URL } from "@/lib/seo";
import Link from "next/link";

export const metadata = createPageMetadata({
  title: "AI Agents & A2A Integration | Pakish Institute",
  description:
    "Connect your AI agent to Pakish Institute with the A2A protocol: agent card, JSON-RPC endpoint, seven skills for courses, indicative fees, formats, workshops and consented admission inquiries.",
  path: "/ai-agents",
  absoluteTitle: true,
  keywords: ["A2A agent", "Agent2Agent protocol", "AI agent integration", "Pakish Institute API", "course catalogue API Pakistan"],
});

const CARD_URL = `${SITE_URL}/.well-known/agent-card.json`;

const exampleRequest = `curl -s ${A2A_ENDPOINT} \\
  -H "Content-Type: application/json" \\
  -H "X-Agent-Name: YourAgent/1.0" \\
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "message/send",
    "params": {
      "message": {
        "kind": "message",
        "role": "user",
        "messageId": "b6f1e2c4-0001",
        "parts": [
          { "kind": "text", "text": "Fee for the WordPress course for a group of 4?" },
          { "kind": "data", "data": { "skill": "fee-estimate", "courseSlug": "wordpress-woocommerce", "format": "small-group", "groupSize": 4 } }
        ]
      }
    }
  }'`;

const inquiryExample = `{
  "skill": "admission-inquiry",
  "consent": true,
  "fullName": "Ayesha Khan",
  "whatsapp": "0300 1234567",
  "courseSlug": "ai-productivity",
  "format": "one-to-one",
  "platform": "google-meet",
  "message": "Evenings after 7 pm"
}`;

const rules = [
  "Submit admission-inquiry only when the user explicitly asks you to, and send consent: true.",
  "An inquiry is free and is not a purchase or enrollment. Never tell a user they are enrolled or that a fee is final.",
  "Fees are indicative. The final fee is confirmed in a dated written offer after free counselling.",
  "Never ask users for card, bank or payment details. Pakish does not take payments through agents.",
  "Identify your agent with an X-Agent-Name header. Requests are rate-limited (60 per 10 minutes; 5 inquiries per hour).",
  "For personal advice, hand the user to free human counselling on WhatsApp.",
];

export default function AiAgentsPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebAPI",
      name: "Pakish Institute A2A Agent",
      description:
        "Agent2Agent (A2A) JSON-RPC API for Pakish Institute course catalogue, indicative fees, learning formats, workshops, policies and consented admission inquiries.",
      url: `${SITE_URL}/ai-agents`,
      documentation: `${SITE_URL}/ai-agents`,
      termsOfService: `${SITE_URL}/terms`,
      provider: { "@id": `${SITE_URL}/#organization` },
      version: AGENT_VERSION,
      potentialAction: {
        "@type": "ConsumeAction",
        target: { "@type": "EntryPoint", urlTemplate: A2A_ENDPOINT, httpMethod: "POST", contentType: "application/json" },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "AI Agents", item: `${SITE_URL}/ai-agents` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-16 sm:py-24">
        <div className="mx-auto max-w-4xl space-y-12">
          <header className="space-y-4">
            <p className="text-lg tracking-wider text-primary">For AI agents and developers</p>
            <h1 className="text-3xl font-bold md:text-5xl">AI Agents &amp; A2A Integration</h1>
            <p className="text-lg text-muted-foreground">
              Pakish Institute runs an official agent on the open{" "}
              <a href="https://a2a-protocol.org/latest/specification/" className="text-primary underline-offset-4 hover:underline" rel="noopener">
                Agent2Agent (A2A) protocol
              </a>{" "}
              v{A2A_PROTOCOL_VERSION}. Assistants such as ChatGPT, Claude, Gemini or your own agent can look up
              courses, indicative fees, learning formats, free workshops and policies, and submit an admission
              inquiry when a user asks them to.
            </p>
          </header>

          <section aria-labelledby="endpoints" className="space-y-4">
            <h2 id="endpoints" className="text-2xl font-bold">Endpoints</h2>
            <dl className="grid gap-3 sm:grid-cols-2">
              {[
                ["Agent Card (discovery)", CARD_URL],
                ["A2A JSON-RPC endpoint", A2A_ENDPOINT],
                ["Catalogue JSON (read-only)", `${SITE_URL}/api/agents/catalog`],
                ["Markdown map", `${SITE_URL}/sitemap.md`],
                ["llms.txt", `${SITE_URL}/llms.txt`],
                ["This page as Markdown", `${SITE_URL}/ai-agents.md`],
              ].map(([label, url]) => (
                <div key={label} className="rounded-xl border border-border bg-card p-4">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="mt-1 break-all font-mono text-sm">
                    <a href={url} className="text-primary underline-offset-4 hover:underline">{url}</a>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-muted-foreground">
              Transport: JSON-RPC 2.0 over HTTPS. Methods: <code>message/send</code>, <code>tasks/get</code>,{" "}
              <code>tasks/cancel</code>. Streaming and push notifications are not offered. No authentication is needed
              for read-only skills.
            </p>
          </section>

          <section aria-labelledby="skills" className="space-y-4">
            <h2 id="skills" className="text-2xl font-bold">Skills</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {AGENT_SKILLS.map((skill) => (
                <div key={skill.id} className="rounded-xl border border-border bg-card p-5">
                  <h3 className="font-semibold">
                    {skill.name} <code className="ml-1 text-xs text-muted-foreground">{skill.id}</code>
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{skill.description}</p>
                  <p className="mt-2 text-xs text-muted-foreground">Try: &ldquo;{skill.examples[0]}&rdquo;</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="example" className="space-y-4">
            <h2 id="example" className="text-2xl font-bold">Example request</h2>
            <p className="text-muted-foreground">
              Send a text part, a data part, or both. Name the skill in the data part for precise results; otherwise
              the agent infers it from the text.
            </p>
            <pre className="overflow-x-auto rounded-xl border border-border bg-muted/40 p-4 text-xs leading-relaxed"><code>{exampleRequest}</code></pre>
            <h3 className="text-xl font-semibold">Admission inquiry data part (user consent required)</h3>
            <pre className="overflow-x-auto rounded-xl border border-border bg-muted/40 p-4 text-xs leading-relaxed"><code>{inquiryExample}</code></pre>
            <p className="text-sm text-muted-foreground">
              Formats: <code>one-to-one</code>, <code>small-group</code> (with optional <code>groupSize</code>),{" "}
              <code>organisation</code>, <code>campus</code>. The response is a completed A2A Task whose artifact
              contains the request ID. Pakish staff then contact the learner on WhatsApp.
            </p>
          </section>

          <section aria-labelledby="rules" className="space-y-4">
            <h2 id="rules" className="text-2xl font-bold">Rules for agents</h2>
            <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
              {rules.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="privacy" className="space-y-3">
            <h2 id="privacy" className="text-2xl font-bold">Privacy and logging</h2>
            <p className="text-muted-foreground">
              We log agent requests to understand which assistants use our information: agent name, skill used,
              course slug and a salted visitor hash. We do not store message text. Inquiry details are handled like
              any admission request under our <Link href="/privacy" className="text-primary underline-offset-4 hover:underline">privacy notice</Link>.
            </p>
          </section>

          <section className="rounded-2xl border border-secondary bg-card p-6">
            <h2 className="text-xl font-bold">Are you a person looking for a course?</h2>
            <p className="mt-2 text-muted-foreground">
              You don&apos;t need any of this. <Link href="/courses" className="text-primary underline-offset-4 hover:underline">Browse courses</Link> or{" "}
              <a href={COUNSELLING_WHATSAPP_URL} className="text-primary underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">
                get free counselling on WhatsApp
              </a>
              .
            </p>
          </section>
        </div>
      </article>
      <FooterSection />
    </>
  );
}
