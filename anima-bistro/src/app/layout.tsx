import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "L'Anima Bistro — Authentic Italian Cuisine",
  description:
    "An authentic culinary journey through Italy, redefined for the modern palate. Experience handmade pasta, stone-baked pizza, and curated wines in the heart of the city.",
  keywords: ["Italian restaurant", "authentic Italian", "handmade pasta", "wood-fired pizza", "fine dining", "bistro"],
  openGraph: {
    title: "L'Anima Bistro — Authentic Italian Cuisine",
    description: "An authentic culinary journey through Italy, redefined for the modern palate.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
