import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spiral — find the patterns you can't see yourself",
  description:
    "Spiral is a daily check-in app that finds hidden correlations in your own data: mood, sleep, alcohol, exercise, coffee, phone usage, and more.",
  openGraph: {
    title: "Spiral — find the patterns you can't see yourself",
    description:
      "Daily check-in app that surfaces hidden correlations in your own data.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg text-ink min-h-screen">{children}</body>
    </html>
  );
}
