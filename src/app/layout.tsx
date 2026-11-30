import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./portfolio-refinement.css";
import "./portfolio-landscape.css";
import "./portfolio-landscape-sections.css";

const archivo = localFont({
  src: "../../public/fonts/archivo.ttf",
  variable: "--font-archivo",
  display: "swap",
  weight: "100 900",
});

const instrument = localFont({
  src: "../../public/fonts/instrument-sans.ttf",
  variable: "--font-instrument",
  display: "swap",
  weight: "400 700",
});
const plexMono = localFont({
  src: "../../public/fonts/ibm-plex-mono.ttf",
  variable: "--font-plex-mono",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Pradeep Vuyyuru — Software & Security",
  description:
    "Software engineering and cybersecurity. Selected projects in PKI, cloud infrastructure, software-defined networks, and protocol analysis by Pradeep Vuyyuru.",
  openGraph: {
    title: "Pradeep Vuyyuru — Software & Security",
    description: "Building software. Thinking about what keeps it secure.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrument.variable} ${plexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
