import { renderToBuffer } from "@react-pdf/renderer";
import { buildResume } from "@/app/data/resume";
import { ResumeDocument } from "./resume-document";

/**
 * The CV as a PDF, rendered from app/data on each request, so the download is
 * always current. No stored file, no headless browser.
 */
export async function GET() {
  const pdf = await renderToBuffer(<ResumeDocument r={buildResume()} />);

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Denis-Choirul-Ramadhani-Resume.pdf"',
      "Cache-Control": "no-store",
    },
  });
}
