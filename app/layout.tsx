import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Standup Blocker Tracker — Resolve Team Blockers Automatically",
  description: "Parses standup messages to identify blockers and automatically creates follow-up tasks and reminders for engineering managers and scrum masters."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="263165c5-97db-4cd1-ae7d-0dd83cb908fa"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
