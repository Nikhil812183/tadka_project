"use client";

import { useEffect, useRef } from "react";

export default function CategoryTabs({ categories, activeCategory, onTabClick }) {
  const containerRef = useRef(null);
  const activeTabRef = useRef(null);

  // Automatically scroll active category tab pill into view horizontally
  useEffect(() => {
    if (activeTabRef.current && containerRef.current) {
      const container = containerRef.current;
      const tab = activeTabRef.current;

      const containerWidth = container.offsetWidth;
      const tabWidth = tab.offsetWidth;
      const tabLeft = tab.offsetLeft;

      // Scroll so the active tab is centered in the container
      const scrollPosition = tabLeft - containerWidth / 2 + tabWidth / 2;
      container.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      });
    }
  }, [activeCategory]);

  return (
    <div className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-sm transition-all duration-300">
      <div className="max-w-md mx-auto px-4 py-3">
        <div
          ref={containerRef}
          className="flex gap-2 overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap pb-1"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                ref={isActive ? activeTabRef : null}
                onClick={() => onTabClick(category)}
                className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all duration-300 ease-out cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-orange-500 to-red-500 text-white border-transparent shadow-md shadow-orange-500/25 scale-105"
                    : "bg-orange-50/50 text-orange-950 border-orange-100/70 hover:bg-orange-50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
