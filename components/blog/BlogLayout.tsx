"use client";

import { FaWhatsapp } from "react-icons/fa";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const WA_FAB_URL =
  "https://wa.me/918188887958?text=" +
  encodeURIComponent("Hi! I'm interested in an AI Front Desk for my clinic.");

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      <main className="relative min-h-screen">
        {children}
        <div className="sticky bottom-2 z-50 h-0">
          <a
            href={WA_FAB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
            aria-label="Chat on WhatsApp"
          >
            <FaWhatsapp size={28} color="white" />
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
