import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Booked Out",
    default: "Booked Out — AI answering + booking for UK heating & plumbing firms",
  },
  description:
    "UK heating firms lose jobs because no one answers the phone when they're on a job. Booked Out answers in under 30 seconds, qualifies the caller, and books the job straight into their diary — 24/7. Live in 7 days.",
  authors: [{ name: "Jelvin Kiteete" }],
  openGraph: {
    siteName: "Booked Out",
    title: "Booked Out — every call answered, every job booked",
    description:
      "AI answering + booking for UK heating, plumbing, and HVAC firms. Live in 7 days. Prove it in 14.",
    type: "website",
    url: "https://bookedout.example",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Booked Out — every call answered, every job booked",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Booked Out — every call answered, every job booked",
    description: "AI answering + booking for UK heating, plumbing, and HVAC firms.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1E3A5F",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={`${interTight.variable} ${instrumentSerif.variable} h-full antialiased`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <span className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
