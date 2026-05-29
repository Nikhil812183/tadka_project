import { isVegItem } from "@/data/menuHelper";

export default function MenuSection({ categoryName, items }) {
  // Generate valid HTML id from category name
  const sectionId = categoryName.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <section
      id={sectionId}
      className="scroll-mt-16 px-4 py-6 border-b border-orange-50 bg-white"
    >
      {/* Category Heading */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-orange-100">
        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-gradient-to-b from-orange-500 to-red-500"></span>
          {categoryName}
        </h3>
        <span className="text-xs text-gray-500 font-medium">
          {items.length} {items.length === 1 ? "Item" : "Items"}
        </span>
      </div>

      {/* Item List */}
      <div className="divide-y divide-gray-100">
        {items.map((item, index) => {
          const isVeg = isVegItem(item.name, categoryName);

          return (
            <div
              key={index}
              className="py-3.5 flex items-center justify-between gap-4 group active:bg-orange-50/30 px-1 rounded-lg transition-colors duration-150"
            >
              {/* Left Side: Veg Indicator + Name */}
              <div className="flex items-center gap-2.5 min-w-0">
                {/* Veg/Non-Veg Indicator Box */}
                <div
                  className={`w-4 h-4 border shrink-0 flex items-center justify-center rounded-[3px] p-[2px] ${
                    isVeg ? "border-green-600" : "border-red-600"
                  }`}
                  aria-label={isVeg ? "Veg" : "Non-Veg"}
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      isVeg ? "bg-green-600" : "bg-red-600"
                    }`}
                  ></div>
                </div>

                {/* Item Name */}
                <span className="font-semibold text-gray-800 text-sm md:text-base truncate leading-snug group-hover:text-orange-600 transition-colors">
                  {item.name}
                </span>
              </div>

              {/* Right Side: Price */}
              <div className="font-bold text-gray-900 text-sm md:text-base shrink-0 flex items-center gap-0.5">
                <span className="text-orange-600 text-xs font-medium">₹</span>
                {item.price}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
