"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cartCount, openCart } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <Image src="/logo.svg" alt="Dexe India" width={140} height={40} className="brightness-0 invert" />
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="#products" className="text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium uppercase tracking-wider">Products</Link>
              <Link href="#results" className="text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium uppercase tracking-wider">Results</Link>
              <Link href="#why-dexe" className="text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium uppercase tracking-wider">Why Dexe</Link>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <button onClick={openCart} className="text-gray-300 hover:text-white transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-champagne text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <Link href="#shop" className="bg-champagne hover:bg-champagne-dark text-black px-6 py-2 rounded-full font-medium transition-all">
              Explore Collection
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={openCart} className="text-gray-300 hover:text-white transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-champagne text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="text-gray-300 hover:text-white">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
