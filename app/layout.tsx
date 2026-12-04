import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Beauty & Beast | Build Your Strongest Self",
  description:
    "Train with purpose at Beauty & Beast. Explore strength training, personal coaching and membership plans.",
  metadataBase: new URL("https://gym-beauty-beast.pages.dev")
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
