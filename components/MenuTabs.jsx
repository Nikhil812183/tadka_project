"use client";

import { useState, useEffect, useRef } from "react";
import MenuItem from "./MenuItem";
import DesktopMenu from "./DesktopMenu";

export default function MenuTabs({ menuData }) {
  const categories = Object.keys(menuData);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayCategory, setDisplayCategory] = useState(categories[0]);

  const containerRef = useRef(null);
  const activeTabRef = useRef(null);

  // Transition category on mobile clicks
  const handleTabChange = (category) => {
    if (category === activeCategory) return;
    
    setIsTransitioning(true);
    setActiveCategory(category);
    
    setTimeout(() => {
      setDisplayCategory(category);
      setIsTransitioning(false);
    }, 200);
  };

  // Keep mobile horizontal pill centered
  useEffect(() => {
    if (activeTabRef.current && containerRef.current) {
      const container = containerRef.current;
      const tab = activeTabRef.current;

      const containerWidth = container.offsetWidth;
      const tabWidth = tab.offsetWidth;
      const tabLeft = tab.offsetLeft;

      const scrollPosition = tabLeft - containerWidth / 2 + tabWidth / 2;
      container.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      });
    }
  }, [activeCategory]);

  return (
    <div className="w-full">
      
      {/* 1. Desktop & Tablet Layout (Visible >= md) */}
      <div className="hidden md:block">
        <DesktopMenu menuData={menuData} />
      </div>

      {/* 2. Mobile Layout (Visible < md) */}
      <div className="block md:hidden flex flex-col w-full">
        {/* Sticky pill-tab category bar */}
        <div className="sticky top-[60px] z-30 w-full bg-brand-cream/95 backdrop-blur-md border-b border-orange-100/70 shadow-sm py-3">
          <div className="max-w-md mx-auto px-4">
            <div
              ref={containerRef}
              className="flex gap-2.5 overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap pb-1.5"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    ref={isActive ? activeTabRef : null}
                    onClick={() => handleTabChange(category)}
                    className={`px-4 py-2 text-[11px] font-bold uppercase tracking-wider rounded-full border transition-all duration-300 ease-out cursor-pointer ${
                      isActive
                        ? "bg-brand-orange text-white border-transparent shadow-md shadow-brand-orange/20 scale-102"
                        : "bg-white text-brand-dark border-brand-orange/40 hover:bg-orange-50/50"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Content list area */}
        <div className="bg-white px-5 py-6 mt-4 rounded-2xl border border-orange-100/50 shadow-sm">
          {/* Category Header */}
          <div className="flex items-center justify-between pb-3 border-b border-orange-100 mb-5">
            <h2 className="text-sm font-black text-brand-dark uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-4.5 rounded-full bg-brand-orange"></span>
              {activeCategory}
            </h2>
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">
              {menuData[activeCategory].length} Items
            </span>
          </div>

          {/* Items rendering with transitions */}
          <div
            className={`space-y-1 transition-all duration-200 ease-in-out ${
              isTransitioning ? "opacity-0 translate-y-1" : "opacity-100 translate-y-0"
            }`}
          >
            {menuData[displayCategory].map((item, index) => (
              <MenuItem key={index} item={item} />
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
