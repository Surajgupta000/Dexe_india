import Image from "next/image";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ProductTrilogy from "@/components/ProductTrilogy";
import ResultsVideo from "@/components/ResultsVideo";
import Credibility from "@/components/Credibility";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-champagne selection:text-black">
      <Navbar />
      <Hero />
      <TrustBar />
      <ProductTrilogy />
      <ResultsVideo />
      <Credibility />
      
      {/* Simple Footer */}
      <footer className="bg-black border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-6">
          <div className="mb-4 md:mb-0">
            <div className="flex justify-center md:justify-start mb-2">
              <Image src="/logo.svg" alt="Dexe India" width={140} height={40} className="brightness-0 invert" />
            </div>
            <p className="text-gray-400 text-sm">
              Head Office: Transport Nagar, Lucknow, India | Corporate Office: Sector 24, Gurgaon, India
            </p>
          </div>
          <div className="text-gray-400 text-sm">
            <p className="mb-1">For any queries and help,</p>
            <p className="text-white text-lg">Contact Us: <span className="text-champagne font-medium">7052915004</span></p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-gray-500 text-xs">
          <p>&copy; {new Date().getFullYear()} Dexe India. All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-1">Made with <span className="text-red-500 text-sm">❤️</span> in India for the world.</p>
        </div>
      </footer>
    </main>
  );
}
