"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingBag } from "lucide-react";

// Generating 20 products
const baseProducts = [
  {
    name: "Hair Building Fiber",
    description: "Instantly conceals hair loss and thinning areas. Made from natural, colored keratin protein.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Black Hair Shampoo",
    description: "Wash your hair into a lustrous black in just 5 minutes. Enriched with natural plant extracts.",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Hair Holding Spray",
    description: "Lock in your hair fibers with our extreme hold formula. Weather-resistant and long-lasting.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Argan Oil Hair Mask",
    description: "Deeply condition and restore shine with our premium argan oil formulation.",
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Keratin Smooth Serum",
    description: "Eliminate frizz and add brilliant shine with this lightweight keratin serum.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
  }
];

const productImages = [
  "/products/IMG-20260508-WA0020.jpg",
  "/products/IMG-20260508-WA0021.jpg",
  "/products/IMG-20260508-WA0022.jpg",
  "/products/IMG-20260508-WA0023.jpg",
  "/products/IMG-20260508-WA0024.jpg",
  "/products/IMG-20260508-WA0025.jpg",
  "/products/IMG-20260508-WA0026.jpg",
  "/products/IMG-20260508-WA0027.jpg",
  "/products/IMG-20260508-WA0028.jpg",
  "/products/IMG-20260508-WA0029.jpg",
  "/products/IMG-20260508-WA0030.jpg",
  "/products/IMG-20260508-WA0031.jpg",
  "/products/IMG-20260508-WA0032.jpg",
  "/products/IMG-20260508-WA0033.jpg",
  "/products/IMG-20260508-WA0034.jpg",
  "/products/IMG-20260508-WA0035.jpg",
  "/products/IMG-20260508-WA0036.jpg",
  "/products/IMG-20260508-WA0037.jpg",
  "/products/IMG-20260508-WA0038.jpg",
  "/products/IMG-20260508-WA0039.jpg",
  "/products/IMG-20260508-WA0040.jpg",
  "/products/IMG-20260508-WA0041.jpg",
  "/products/IMG-20260508-WA0042.jpg",
];

export const products = Array.from({ length: 23 }).map((_, index) => {
  const base = baseProducts[index % baseProducts.length];
  return {
    id: index + 1,
    name: `${base.name} ${index > 4 ? `Edition ${Math.ceil((index + 1) / 5)}` : ''}`.trim(),
    description: base.description,
    image: productImages[index],
  };
});

export default function ProductTrilogy() {
  const { addToCart } = useCart();

  return (
    <section id="products" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">Our Luxury Collection</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A complete regimen designed to restore your confidence with professional-grade formulas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: (index % 4) * 0.1 }}
              viewport={{ once: true }}
              className="group flex flex-col"
            >
              <Link href={`/product/${product.id}`} className="flex-grow">
                <div className="relative h-64 w-full overflow-hidden rounded-t-2xl bg-white/5 border border-white/10 border-b-0">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  />
                </div>
                <div className="p-6 bg-black border-x border-white/10 relative flex-grow">
                  <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-champagne/30 to-transparent" />
                  <h3 className="font-serif text-lg text-white mb-2 line-clamp-1">{product.name}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                    {product.description}
                  </p>
                </div>
              </Link>
              <div className="p-6 bg-black border border-white/10 border-t-0 rounded-b-2xl mt-auto">
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    addToCart(product);
                  }}
                  className="w-full py-3 rounded border border-white/20 text-white text-xs tracking-wider uppercase hover:bg-white hover:text-black transition-colors flex justify-center items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
