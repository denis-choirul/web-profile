import { resumeMarkdown } from "@/app/data/resume";

/** The CV as Markdown, generated from app/data. Used by `pnpm cv`. */
export function GET() {
  return new Response(resumeMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
