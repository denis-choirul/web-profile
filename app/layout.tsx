import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/app/components/nav";
import { Footer } from "@/app/components/footer";
import { site } from "@/app/data/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Denis Choirul Ramadhani, Fullstack Developer",
    template: "%s · Denis Choirul Ramadhani",
  },
  description:
    "Fullstack web developer with 6+ years shipping production apps end to end. Laravel & Filament on the backend, Next.js & TypeScript on the front, Docker & Traefik in prod.",
  openGraph: {
    title: "Denis Choirul Ramadhani, Fullstack Developer",
    description:
      "Fullstack web developer shipping production apps end to end, from API design to self-managed VPS infra.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        {/* Set theme before paint to avoid a flash of the wrong mode.
            suppressHydrationWarning: this script has no client equivalent, and
            some browser extensions rewrite it, which would otherwise warn. */}
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);var e=document.documentElement;e.classList.toggle('dark',d);e.style.colorScheme=d?'dark':'light';}catch(e){}})();`,
          }}
        />
      </head>
      <body className="relative min-h-full flex flex-col bg-bg text-text">
        {/* One continuous gradient behind the nav + hero, so there's no seam */}
        <div
          aria-hidden="true"
          className="bg-mesh pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] print:hidden"
        />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
