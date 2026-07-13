import "../global.css";
import { Metadata } from "next";
import { Analytics } from "./components/analytics";

export const metadata: Metadata = {
  metadataBase: new URL("https://saulius-d3v-portfolio.vercel.app"),
  title: {
    default: "saulius d3v",
    template: "%s | saulius d3v",
  },
  description: "Freelance software portfolio for SaaS, automation, AI agents, mobile apps, and data systems.",
  openGraph: {
    title: "saulius d3v",
    description:
      "Freelance software portfolio for SaaS, automation, AI agents, mobile apps, and data systems.",
    url: "https://saulius-d3v-portfolio.vercel.app",
    siteName: "saulius d3v",
    images: [
      {
        url: "/og.png",
        width: 1920,
        height: 1080,
      },
    ],
    locale: "en-US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: "saulius d3v",
    card: "summary_large_image",
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-64.png", sizes: "64x64", type: "image/png" },
      { url: "/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon-32.png",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <Analytics />
      </head>
      <body
        className={`bg-black ${process.env.NODE_ENV === "development" ? "debug-screens" : undefined
          }`}
      >
        {children}
      </body>
    </html>
  );
}
