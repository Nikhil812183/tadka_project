"use client";

import { useState, useEffect } from "react";
import MenuItem from "./MenuItem";

export default function DesktopMenu({ menuData }) {
  const categories = Object.keys(menuData);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayCategory, setDisplayCategory] = useState(categories[0]);

  const handleTabChange = (category) => {
    if (category === activeCategory) return;
    
    setIsTransitioning(true);
    setActiveCategory(category);
    
    setTimeout(() => {
      setDisplayCategory(category);
      setIsTransitioning(false);
    }, 200);
  };

  return (
    <div className="grid grid-cols-12 gap-8 items-start">
      
      {/* Sticky Left Sidebar Categories */}
      <aside className="col-span-4 sticky top-[100px] bg-white border border-orange-100/60 rounded-2xl p-6 shadow-sm">
        <h3 className="text-xs font-black uppercase tracking-widest text-stone-400 mb-4 px-2">
          Categories
        </h3>
        
        <div className="space-y-1">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => handleTabChange(category)}
                className={`w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-brand-orange text-white shadow-md shadow-brand-orange/20 scale-[1.02]"
                    : "text-stone-700 hover:text-brand-orange hover:bg-orange-50/50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Content Dishes Grid */}
      <main className="col-span-8 bg-white border border-orange-100/60 rounded-2xl p-8 shadow-sm">
        
        {/* Category Header inside content */}
        <div className="flex items-center justify-between pb-4 border-b border-orange-100 mb-6">
          <h2 className="text-xl font-black text-brand-dark uppercase tracking-wider flex items-center gap-2">
            <span className="w-1.5 h-5 rounded-full bg-brand-orange"></span>
            {activeCategory}
          </h2>
          <span className="text-xs text-stone-400 font-bold uppercase tracking-wider">
            {menuData[activeCategory].length} {menuData[activeCategory].length === 1 ? "Item" : "Items"}
          </span>
        </div>

        {/* 2-column grid of items with transitions */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1.5 transition-all duration-200 ease-in-out ${
            isTransitioning ? "opacity-0 translate-y-1" : "opacity-100 translate-y-0"
          }`}
        >
          {menuData[displayCategory].map((item, index) => (
            <MenuItem key={index} item={item} />
          ))}
        </div>

      </main>

    </div>
  );
}
