import { getMarkdownDoc, listMarkdownPaths } from "@/lib/agents/markdown";

export const dynamic = "force-static";

export function generateStaticParams() {
  return listMarkdownPaths().map((key) => ({ path: key === "index" ? [] : key.split("/") }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params;
  const doc = getMarkdownDoc(path);
  if (!doc) return new Response("Not found", { status: 404 });
  return new Response(doc.body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      Link: `<${doc.canonical}>; rel="canonical"`,
      "X-Robots-Tag": "noindex, follow",
    },
  });
}
