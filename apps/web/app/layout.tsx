import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Scriptus Maximus v7.0",
  description: "Screenplay, storyboard & script — avoid drift",
  icons: { icon: "/logo.png", apple: "/logo.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-neutral-950 text-neutral-100">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
