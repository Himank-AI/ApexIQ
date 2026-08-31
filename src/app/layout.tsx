import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Oxanium } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const oxanium = Oxanium({
  variable: "--font-oxanium",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibm = IBM_Plex_Sans({
  variable: "--font-ibm",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ibmMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "ApexIQ — AI Race Strategy Copilot",
  description: "Know when to attack. Energy and overtake intelligence for electric motorsport.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${oxanium.variable} ${ibm.variable} ${ibmMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-apex-bg text-apex-text">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
