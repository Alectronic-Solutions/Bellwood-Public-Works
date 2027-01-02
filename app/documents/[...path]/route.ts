import { documents } from "@/lib/documents";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [...documents.keys()].map((path) => ({ path: path.split("/") }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const make = documents.get((await params).path.join("/"));
  if (!make) return new Response(null, { status: 404 });
  return new Response(make(), { headers: { "Content-Type": "application/pdf" } });
}
