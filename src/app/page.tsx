// import Image from "next/image";

import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero-section";
import { HowItWorks } from "@/components/how-it-works";
import { LogoLoader } from "@/components/loader";

import { Suspense } from "react";

export default function Home() {
  return (
      <main className="min-h-screen">
        <Header/>
        <Suspense fallback={<LogoLoader/>}>
          <Hero/>
        </Suspense>
        <HowItWorks/>
        <ContactSection/>
        <Footer/>
      </main>
  );
}
