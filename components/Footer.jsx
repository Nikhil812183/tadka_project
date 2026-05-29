"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  return (
    <footer className="bg-brand-dark text-stone-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-orange-950/40">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        
        {/* Brand/Tagline */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group mb-3 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-orange to-red-600 flex items-center justify-center text-white">
              <svg className="w-4.5 h-4.5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"></path>
              </svg>
            </div>
            <span className="font-display font-black text-base tracking-wider text-white">
              TADKA<span className="text-brand-orange">.</span>
            </span>
          </Link>
          <p className="text-xs sm:text-sm text-amber-100/75 max-w-sm mx-auto font-medium italic">
            "Authentic Hyderabadi Flavors, Served Fresh 🍛"
          </p>
        </div>

        {/* Thank You Note */}
        <div className="mb-8">
          <p className="text-lg font-display font-black text-brand-orange italic tracking-wide">
            Thank you, Visit Again 🙏
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-brand-orange to-transparent mx-auto mt-2"></div>
        </div>

        {/* Ordering Notice */}
        <p className="text-xs text-amber-50/75 bg-brand-orange/15 border border-brand-orange/20 rounded-full py-1.5 px-6 mb-8 font-medium">
          Order Instructions: Please note your selections and place your order at the counter!
        </p>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-bold uppercase tracking-wider mb-8">
          <Link
            href="/"
            onClick={() => {
              if (pathname === "/") {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="text-stone-300 hover:text-brand-orange transition-colors cursor-pointer"
          >
            Home
          </Link>
          <span className="text-stone-700">|</span>
          <Link
            href="/menu"
            className="text-stone-300 hover:text-brand-orange transition-colors cursor-pointer"
          >
            Menu
          </Link>
        </div>

        {/* Copyright */}
        <div className="w-full max-w-xs border-t border-stone-800/80 pt-6 text-[10px] text-stone-500 font-medium leading-relaxed">
          <p>© 2025 Tadka Biryani House. All rights reserved.</p>
          <p className="mt-1">
            Premium Authentic Telugu Restaurant.
          </p>
        </div>

      </div>
    </footer>
  );
}
