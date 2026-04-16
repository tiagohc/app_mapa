import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "App Mapa",
  description: "App Mapa -  App para reportar problemas nas vias públicas.",
  openGraph: {
    title: "App Mapa",
    description: "App Mapa -  App para reportar problemas nas vias públicas.",
    url: "https://app-mapa.vercel.app",
    siteName: "App Mapa",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "App Mapa Logo",
      },
    ],
    locale: "pt_PT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "App Mapa",
    description: "App Mapa -  App para reportar problemas nas vias públicas.",
    images: ["/images/logo.png"],
  },
  icons: {
    icon: "/icons/favicon.ico",
    shortcut: "/icons/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Se quiseres garantir, podes adicionar manualmente também: */}
        <link rel="icon" href="/icons/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <meta property="og:image" content="/images/logo.png" />
        <meta name="twitter:image" content="/images/logo.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0f172a" />
        <link rel="apple-touch-icon" href="/icons/apple-icon.png" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange >
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}