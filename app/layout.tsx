import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Beauty & Beast Fitness Studio | Train With Intent",
  description:
    "Build strength, move with confidence and make training part of your life at Beauty & Beast Fitness Studio.",
  metadataBase: new URL("https://gym-beauty-beast.hashtagdigitalmarketing-in.workers.dev"),
  openGraph: {
    title: "Beauty & Beast Fitness Studio",
    description: "The work is yours. The space is ours.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
