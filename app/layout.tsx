import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Terminal from "@/components/Terminal";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--mono",
  display: "swap",
});

const description =
  "Ivan Shishkin studies computer science at UC Irvine, where he serves as president of the AI Safety Collective and the Kairos AI Safety Action Chapter.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ivanshishkin.com"),
  title: { default: "Ivan Shishkin", template: "%s — Ivan Shishkin" },
  description,
  openGraph: {
    title: "Ivan Shishkin",
    description,
    url: "/",
    siteName: "Ivan Shishkin",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>
        {children}
        <Terminal />
      </body>
    </html>
  );
}
