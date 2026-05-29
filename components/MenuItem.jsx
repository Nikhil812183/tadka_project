export default function MenuItem({ item }) {
  const { name, price, veg } = item;

  return (
    <div className="flex items-center justify-between gap-4 py-3 px-2 -mx-2 rounded-xl active:bg-orange-50/40 hover:bg-orange-50/20 transition-all duration-150 group">
      
      {/* Left side: Veg Indicator Box & Name */}
      <div className="flex items-center gap-2.5 min-w-0">
        
        {/* Indicator Box: Green for Veg, Red for Non-veg */}
        <div
          className={`w-3.5 h-3.5 border shrink-0 flex items-center justify-center rounded-[3px] p-[1.5px] ${
            veg ? "border-green-600" : "border-red-600"
          }`}
          aria-label={veg ? "Vegetarian" : "Non-Vegetarian"}
        >
          <div
            className={`w-1.5 h-1.5 rounded-full ${
              veg ? "bg-green-600" : "bg-red-600"
            }`}
          ></div>
        </div>

        {/* Item Name */}
        <span className="font-semibold text-stone-800 text-sm sm:text-base leading-snug truncate group-hover:text-brand-orange transition-colors">
          {name}
        </span>
      </div>

      {/* Right side: Price */}
      <div className="flex items-center font-bold text-brand-orange text-sm sm:text-base shrink-0">
        <span className="text-xs mr-0.5 font-semibold text-brand-orange/80">₹</span>
        {price}
      </div>

    </div>
  );
}
