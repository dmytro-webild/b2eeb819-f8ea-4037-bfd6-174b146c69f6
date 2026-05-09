import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Café Tisslite Ouarzazate | Ouvert 24h/24',
  description: 'Découvrez Café Tisslite à Ouarzazate. Café d\'exception, ambiance chaleureuse et service 24h/24 sur l\'Av. Moulay Rachid.',
  openGraph: {
    "title": "Café Tisslite Ouarzazate",
    "description": "Votre pause café ouverte à toute heure à Ouarzazate.",
    "siteName": "Café Tisslite",
    "type": "website"
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
