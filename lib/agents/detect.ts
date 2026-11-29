/**
 * Classify AI agents, AI crawlers and search bots from the User-Agent.
 * Runtime-neutral (no Node APIs) so it can run in proxy.ts and route handlers.
 */

export type AgentCategory =
  | "ai-training-crawler"
  | "ai-search-crawler"
  | "ai-assistant"
  | "search-engine"
  | "a2a-client"
  | "other-bot";

export interface AgentSignature {
  name: string;
  operator: string;
  category: AgentCategory;
  pattern: RegExp;
}

/** Order matters: more specific tokens first. */
export const AGENT_SIGNATURES: AgentSignature[] = [
  { name: "ChatGPT-User", operator: "OpenAI", category: "ai-assistant", pattern: /ChatGPT-User/i },
  { name: "OAI-SearchBot", operator: "OpenAI", category: "ai-search-crawler", pattern: /OAI-SearchBot/i },
  { name: "GPTBot", operator: "OpenAI", category: "ai-training-crawler", pattern: /GPTBot/i },
  { name: "Claude-User", operator: "Anthropic", category: "ai-assistant", pattern: /Claude-User/i },
  { name: "Claude-SearchBot", operator: "Anthropic", category: "ai-search-crawler", pattern: /Claude-SearchBot/i },
  { name: "ClaudeBot", operator: "Anthropic", category: "ai-training-crawler", pattern: /ClaudeBot|anthropic-ai/i },
  { name: "Perplexity-User", operator: "Perplexity", category: "ai-assistant", pattern: /Perplexity-User/i },
  { name: "PerplexityBot", operator: "Perplexity", category: "ai-search-crawler", pattern: /PerplexityBot/i },
  { name: "Google-Agent", operator: "Google", category: "ai-assistant", pattern: /Google-Agent|Gemini/i },
  { name: "Googlebot", operator: "Google", category: "search-engine", pattern: /Googlebot|Google-InspectionTool|GoogleOther/i },
  { name: "Bingbot", operator: "Microsoft", category: "search-engine", pattern: /bingbot|BingPreview/i },
  { name: "Copilot", operator: "Microsoft", category: "ai-assistant", pattern: /Copilot/i },
  { name: "Applebot", operator: "Apple", category: "search-engine", pattern: /Applebot/i },
  { name: "Meta-ExternalAgent", operator: "Meta", category: "ai-training-crawler", pattern: /meta-externalagent|meta-externalfetcher|FacebookBot/i },
  { name: "Amazonbot", operator: "Amazon", category: "ai-search-crawler", pattern: /Amazonbot/i },
  { name: "DuckAssistBot", operator: "DuckDuckGo", category: "ai-assistant", pattern: /DuckAssistBot/i },
  { name: "MistralAI-User", operator: "Mistral", category: "ai-assistant", pattern: /MistralAI-User/i },
  { name: "cohere-ai", operator: "Cohere", category: "ai-training-crawler", pattern: /cohere-ai|cohere-training/i },
  { name: "YouBot", operator: "You.com", category: "ai-search-crawler", pattern: /YouBot/i },
  { name: "Bytespider", operator: "ByteDance", category: "ai-training-crawler", pattern: /Bytespider/i },
  { name: "CCBot", operator: "Common Crawl", category: "ai-training-crawler", pattern: /CCBot/i },
  { name: "DeepSeekBot", operator: "DeepSeek", category: "ai-search-crawler", pattern: /DeepSeek/i },
  { name: "YandexBot", operator: "Yandex", category: "search-engine", pattern: /YandexBot/i },
  { name: "DuckDuckBot", operator: "DuckDuckGo", category: "search-engine", pattern: /DuckDuckBot/i },
];

export interface AgentIdentity {
  name: string;
  operator: string;
  category: AgentCategory;
}

export function classifyUserAgent(userAgent: string | null | undefined): AgentIdentity | null {
  if (!userAgent) return null;
  for (const signature of AGENT_SIGNATURES) {
    if (signature.pattern.test(userAgent)) {
      return { name: signature.name, operator: signature.operator, category: signature.category };
    }
  }
  if (/bot|crawler|spider|agent|python-requests|curl|httpx|node-fetch|axios|undici/i.test(userAgent)) {
    return { name: genericClientName(userAgent), operator: "Unknown", category: "other-bot" };
  }
  return null;
}

function genericClientName(userAgent: string): string {
  const token = userAgent.split(/[\s;()]/).find((part) => /\//.test(part)) ?? userAgent;
  return token.slice(0, 40);
}

/** Paths that are agent-facing; every hit is logged regardless of user agent. */
export function isAgentFacingPath(pathname: string): boolean {
  return (
    pathname === "/llms.txt" ||
    pathname === "/llms-full.txt" ||
    pathname.startsWith("/.well-known/agent") ||
    pathname.endsWith(".md") ||
    pathname === "/ai-agents" ||
    pathname === "/api/agents/catalog"
  );
}
