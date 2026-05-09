import Image from "next/image";

export default function TrustBar() {
  return (
    <section className="border-y border-white/5 bg-[#121212] py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          <div className="lg:w-1/2 text-center lg:text-left">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">Our Philosophy</h2>
            <p className="text-gray-300 mb-6 leading-relaxed">
              At Dexe, we believe hair is more than just appearance—it&apos;s confidence, identity, and self-expression. Our mission is to deliver innovative, easy-to-use hair care solutions that help you look and feel your best every day.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed border-l-2 border-champagne pl-4">
              In India, Dexe products are jointly introduced and distributed by Sunshine Plus International Private Limited and Tian Shan Biotechnology Xian (Hong Kong), ensuring quality, authenticity, and trust across the nation.
            </p>
          </div>

          <div className="lg:w-1/2 flex flex-col items-center opacity-80 hover:opacity-100 transition-opacity w-full">
            <p className="text-champagne font-medium uppercase tracking-widest text-sm mb-6 text-center">Introduced By</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 lg:gap-12 w-full">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex items-center justify-center w-48 h-32 relative">
                <Image src="/sunshine.svg" alt="Sunshine Plus International" fill className="object-contain p-4" />
              </div>
              
              <div className="hidden sm:block w-px h-16 bg-white/10" />
              
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex items-center justify-center w-48 h-32 relative">
                <Image src="/image1.webp" alt="Tian Shan Biotechnology" fill className="object-contain p-4" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
