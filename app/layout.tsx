import type { Metadata } from "next";
import { Playfair_Display, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yeasin Hasan & Hania Amir — Wedding Invitation",
  description:
    "Join us for the wedding celebration of Yeasin Hasan & Hania Amir on September 18, 2027. We can't wait to celebrate with you!",
  keywords: [
    "wedding",
    "invitation",
    "Yeasin Hasan",
    "Hania Amir",
    "marriage",
    "celebration",
  ],
  authors: [{ name: "Yeasin Hasan & Hania Amir" }],
  openGraph: {
    title: "Yeasin Hasan & Hania Amir — Wedding Invitation",
    description:
      "Join us for our wedding celebration on September 18, 2027. We can't wait to celebrate with you!",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yeasin Hasan & Hania Amir — Wedding Invitation",
    description:
      "Join us for our wedding celebration on September 18, 2027.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
