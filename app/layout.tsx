import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Priti Chauhan | Full Stack Developer",
  description:
    "Portfolio of a passionate Full Stack Developer specializing in React, Next.js, Node.js and modern web technologies.",
  keywords: ["developer", "portfolio", "react", "nextjs", "typescript"],
  openGraph: {
    title: "Priti Chauhan | Full Stack Developer",
    description: "Building beautiful, functional web experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="noise">{children}</body>
    </html>
  );
}
