import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://khalidengineer.github.io"),
  title: "MD Khalid — Windows 11 Desktop",
  description:
    "Interactive Windows 11 Desktop portfolio of MD Khalid, Senior IT Executive.",
  openGraph: {
    title: "MD Khalid — Windows 11 Desktop",
    description:
      "Interactive Windows 11 Desktop portfolio of MD Khalid, Senior IT Executive.",
    url: "https://khalidengineer.github.io",
    type: "website",
  },
  other: {
    google: "notranslate",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#77BDEB",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      translate="no"
      suppressHydrationWarning
      className="h-full w-full overflow-hidden notranslate"
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/wallpaper/windows-11-bloom.webp"
          type="image/webp"
          fetchPriority="high"
        />
      </head>
      <body
        suppressHydrationWarning
        className="h-full w-full overflow-hidden m-0 p-0"
      >
        {children}
      </body>
    </html>
  );
}
