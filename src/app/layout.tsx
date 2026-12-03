import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Bricolage_Grotesque, Lato } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { QueryProvider } from "@/lib/query-provider";
import { Toaster } from "@/components/ui/toast";
import { RestoreSession } from "@/components/restore-session";
import RegisterSW from "@/components/RegisterSW";


const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const lato = Lato({
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://voxunia.vercel.app" ),
  title: {
    default: "Voxunia | Live Q&A and Voting for Community Meetups",
    template: "%s | Voxunia",
  },
  description: "Let your community ask, vote, and be heard. Host live Q&A sessions with real-time voting",
  openGraph: { title: "Voxunia", description:"Live Q&A and voting for community meetups", siteName: "Voxunia", type: "website" },
  twitter: { card: "summary_large_image" },
  icons: { apple: "/icons/apple-touch-icon.png" },
  verification: {
    google: "d4iFOttWGzhrdagadpfJuOzkeqdim20y49SZVF5Gb5g",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${lato.variable}`}>
      <body className={cn("font-lato antialiased")}>
        <RegisterSW/>
        <QueryProvider>
          <RestoreSession/>
          <Toaster/>
          {children}
          <Analytics/>
        </QueryProvider>
      </body>
    </html>
  );
}
