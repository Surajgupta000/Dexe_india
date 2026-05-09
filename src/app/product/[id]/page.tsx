"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import { products } from "@/components/ProductTrilogy";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, ArrowLeft, CheckCircle2 } from "lucide-react";
import { use } from "react";

export default function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const productId = parseInt(resolvedParams.id, 10);
  const product = products.find((p) => p.id === productId);
  const router = useRouter();
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <h1 className="text-2xl font-serif">Product Not Found</h1>
        <button onClick={() => router.push("/")} className="mt-4 text-champagne hover:underline">
          Return Home
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <button 
          onClick={() => router.back()} 
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </button>

        <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
          {/* Product Image */}
          <div className="w-full md:w-1/2">
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 bg-white/5">
              <Image 
                src={product.image} 
                alt={product.name} 
                fill 
                className="object-cover"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <h1 className="font-serif text-4xl md:text-5xl text-white mb-6">{product.name}</h1>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="space-y-6 mb-10">
              <div className="bg-[#121212] p-6 rounded-2xl border border-white/5">
                <h3 className="font-serif text-xl text-champagne mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" /> Description
                </h3>
                <ul className="list-disc list-inside text-gray-400 space-y-2 text-sm">
                  <li>Formulated with high-quality natural ingredients.</li>
                  <li>Designed to integrate seamlessly with your natural hair.</li>
                  <li>Dermatologically tested for safety and effectiveness.</li>
                  <li>Provides an undetectable, natural-looking finish.</li>
                </ul>
              </div>

              <div className="bg-[#121212] p-6 rounded-2xl border border-white/5">
                <h3 className="font-serif text-xl text-champagne mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" /> How to Use
                </h3>
                <ul className="list-decimal list-inside text-gray-400 space-y-2 text-sm">
                  <li>Ensure your hair is completely dry before application.</li>
                  <li>Apply the product evenly over the desired area.</li>
                  <li>Gently pat the area to disperse the product naturally.</li>
                  <li>Use a holding spray if necessary for extended wear.</li>
                </ul>
              </div>

              <div className="bg-[#121212] p-6 rounded-2xl border border-white/5">
                <h3 className="font-serif text-xl text-champagne mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" /> Trusted Quality
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Jointly introduced and distributed by Sunshine Plus International Private Limited and Tian Shan Biotechnology Xian (Hong Kong). We guarantee authenticity and premium quality in every product.
                </p>
              </div>
            </div>

            <button 
              onClick={() => addToCart(product)}
              className="w-full md:w-auto px-10 py-4 bg-champagne hover:bg-champagne-dark text-black rounded-full font-medium transition-all flex items-center justify-center gap-3 text-lg"
            >
              <ShoppingBag className="w-5 h-5" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
