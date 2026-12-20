import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import ModeNav from "@/components/ModeNav";
import CirclesLoginChip from "@/components/CirclesLoginChip";
import { seasonalTheme } from "@/lib/season";

// DM Sans is the official Circles brand typeface (shipped in their media-kit).
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Word Circles",
  description: "A daily word game on Circles",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} h-full antialiased`}
      // The seasonal script below sets data-theme before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/* Runs before first paint on the player's own clock, so the seasonal
            look neither flashes in nor depends on when the page was built. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(t){if(t)document.documentElement.dataset.theme=t})((${seasonalTheme.toString()})(new Date()))`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <CirclesLoginChip />
        <ModeNav />
        {children}
      </body>
    </html>
  );
}
