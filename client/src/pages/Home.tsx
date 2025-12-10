import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Trust } from "@/components/landing/Trust";
import { Benefits } from "@/components/landing/Benefits";
import { Calculator } from "@/components/landing/Calculator";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Features } from "@/components/landing/Features";
import { Cases } from "@/components/landing/Cases";
import { FAQ } from "@/components/landing/FAQ";
import { ContactForm } from "@/components/landing/ContactForm";
import { Footer } from "@/components/landing/Footer";
import { FloatingButtons } from "@/components/landing/FloatingButtons";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-[#0057FF] selection:text-white">
      <Header />
      <main>
        <Hero />
        <Trust />
        <Benefits />
        <Calculator />
        <HowItWorks />
        <Features />
        <Cases />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
