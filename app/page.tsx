import { FaWhatsapp } from "react-icons/fa";
import { translations } from "@/lib/translations";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhatsAppSpotlight from "@/components/WhatsAppSpotlight";
import Projects from "@/components/Projects";
import FeaturedWork from "@/components/FeaturedWork";
import Process from "@/components/Process";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: translations.en.faq.items.map(([name, text]: string[]) => ({
          "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text },
        })),
      }) }} />
      <Navigation />
      <main className="relative min-h-screen">
        <Hero />
        <Services />
        <WhatsAppSpotlight />
        <FeaturedWork />
        <Projects />
        <Process />
        <About />
        <FAQ />
        <Contact />
        <div className="sticky bottom-2 z-50 hidden h-0 min-[1100px]:block">
          <a href="https://wa.me/918188887958" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
            className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#15803D] min-[1400px]:right-6">
            <FaWhatsapp size={26} aria-hidden />
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
