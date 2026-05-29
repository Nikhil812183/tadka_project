"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Handle transparent to dark transition on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll handler for same-page anchors
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);

    if (pathname === "/") {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push(`/#${targetId}`);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-dark/95 backdrop-blur-md shadow-lg py-3 border-b border-orange-950/30"
          : "bg-brand-dark/80 backdrop-blur-sm py-4 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand Name */}
          <Link
            href="/"
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-orange to-red-600 flex items-center justify-center text-white shadow-md shadow-brand-orange/30 group-hover:scale-105 transition-all">
              <svg
                className="w-5 h-5 text-yellow-300"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </div>
            <span className="font-display font-black text-lg tracking-wider text-white group-hover:text-brand-orange transition-colors">
              TADKA<span className="text-brand-orange">.</span>
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              onClick={() => {
                if (pathname === "/") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className={`text-xs font-bold uppercase tracking-widest hover:text-brand-orange transition-colors cursor-pointer ${
                pathname === "/" ? "text-brand-orange" : "text-amber-100"
              }`}
            >
              Home
            </Link>
            
            <a
              href="#our-story"
              onClick={(e) => handleNavClick(e, "our-story")}
              className="text-xs font-bold uppercase tracking-widest text-amber-100 hover:text-brand-orange transition-colors cursor-pointer"
            >
              About Us
            </a>

            <Link
              href="/menu"
              className={`text-xs font-bold uppercase tracking-widest hover:text-brand-orange transition-colors cursor-pointer ${
                pathname === "/menu" ? "text-brand-orange" : "text-amber-100"
              }`}
            >
              Menu
            </Link>

            <a
              href="#find-us"
              onClick={(e) => handleNavClick(e, "find-us")}
              className="text-xs font-bold uppercase tracking-widest text-amber-100 hover:text-brand-orange transition-colors cursor-pointer"
            >
              Find Us
            </a>

            <Link
              href="/menu"
              className="bg-brand-orange text-white font-bold text-xs uppercase tracking-wider py-2 px-5 rounded-full shadow-md shadow-brand-orange/20 hover:bg-orange-600 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              View Menu
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-amber-100 hover:text-brand-orange hover:bg-white/5 focus:outline-none transition-colors cursor-pointer"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-brand-dark border-b border-orange-950/40 shadow-xl overflow-hidden transition-all duration-350 ease-in-out ${
          isOpen ? "max-h-[300px] opacity-100 py-4" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 space-y-4 flex flex-col items-center">
          <Link
            href="/"
            onClick={() => {
              setIsOpen(false);
              if (pathname === "/") {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className={`w-full text-center py-2 text-xs font-bold uppercase tracking-widest hover:text-brand-orange transition-colors cursor-pointer ${
              pathname === "/" ? "text-brand-orange" : "text-amber-100"
            }`}
          >
            Home
          </Link>
          
          <a
            href="#our-story"
            onClick={(e) => handleNavClick(e, "our-story")}
            className="w-full text-center py-2 text-xs font-bold uppercase tracking-widest text-amber-100 hover:text-brand-orange transition-colors cursor-pointer"
          >
            About Us
          </a>

          <Link
            href="/menu"
            onClick={() => setIsOpen(false)}
            className={`w-full text-center py-2 text-xs font-bold uppercase tracking-widest hover:text-brand-orange transition-colors cursor-pointer ${
              pathname === "/menu" ? "text-brand-orange" : "text-amber-100"
            }`}
          >
            Menu
          </Link>

          <a
            href="#find-us"
            onClick={(e) => handleNavClick(e, "find-us")}
            className="w-full text-center py-2 text-xs font-bold uppercase tracking-widest text-amber-100 hover:text-brand-orange transition-colors cursor-pointer"
          >
            Find Us
          </a>

          <Link
            href="/menu"
            onClick={() => setIsOpen(false)}
            className="w-full text-center bg-brand-orange text-white font-bold text-xs uppercase tracking-wider py-2.5 rounded-full shadow-md shadow-brand-orange/20 cursor-pointer"
          >
            View Menu
          </Link>
        </div>
      </div>
    </nav>
  );
}
