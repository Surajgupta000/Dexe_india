import { Clock, ShieldCheck, Droplets, Leaf } from "lucide-react";

export default function Credibility() {
  return (
    <section id="why-dexe" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">Why Choose Dexe?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Scientifically formulated to provide the most natural-looking results without compromising your hair health.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-2 gap-6 h-auto md:h-[500px]">
          {/* Large Bento Item 1 */}
          <div className="md:col-span-2 bg-[#121212] rounded-3xl p-8 border border-white/5 hover:border-champagne/30 transition-colors flex flex-col justify-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-champagne/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 group-hover:bg-champagne/20 transition-colors" />
            <Clock className="w-10 h-10 text-champagne mb-6" />
            <h3 className="font-serif text-2xl text-white mb-3">Instant Results in 30 Seconds</h3>
            <p className="text-gray-400 max-w-md">
              Our micro-fine keratin fibers naturally bind to your existing hair, instantly creating the appearance of naturally thick, full hair in under a minute.
            </p>
          </div>

          {/* Small Bento Item 1 */}
          <div className="bg-[#121212] rounded-3xl p-8 border border-white/5 hover:border-champagne/30 transition-colors flex flex-col justify-center">
            <ShieldCheck className="w-8 h-8 text-champagne mb-4" />
            <h3 className="font-serif text-xl text-white mb-2">Dermatologically Tested</h3>
            <p className="text-gray-400 text-sm">
              Safe for sensitive scalps. Free from harsh chemicals and artificial preservatives.
            </p>
          </div>

          {/* Small Bento Item 2 */}
          <div className="bg-[#121212] rounded-3xl p-8 border border-white/5 hover:border-champagne/30 transition-colors flex flex-col justify-center">
            <Leaf className="w-8 h-8 text-champagne mb-4" />
            <h3 className="font-serif text-xl text-white mb-2">100% Natural Keratin</h3>
            <p className="text-gray-400 text-sm">
              Made from the exact same protein that makes up human hair, ensuring an undetectable blend.
            </p>
          </div>

          {/* Large Bento Item 2 */}
          <div className="md:col-span-2 bg-[#121212] rounded-3xl p-8 border border-white/5 hover:border-champagne/30 transition-colors flex flex-col justify-center relative overflow-hidden group">
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-champagne/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 group-hover:bg-champagne/20 transition-colors" />
            <Droplets className="w-10 h-10 text-champagne mb-6" />
            <h3 className="font-serif text-2xl text-white mb-3">Weather & Sweat Resistant</h3>
            <p className="text-gray-400 max-w-md">
              Strong magnetic static charge ensures the fibers stay securely in place through wind, rain, and perspiration until your next shampoo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
