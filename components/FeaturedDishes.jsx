import Image from "next/image";
import Link from "next/link";

export default function FeaturedDishes() {
  const specialties = [
    {
      name: "Chicken Biryani",
      description: "Fragrant basmati rice slow-cooked with tender spiced chicken, saffron, and aromatic Hyderabadi herbs.",
      image: "/img/dish1.jpg",
      link: "/menu#chicken-biryani",
    },
    {
      name: "Mutton Starters",
      description: "Sizzling, spicy mutton fry cooked with black pepper, fresh curry leaves, and traditional spices.",
      image: "/img/dish2.jpg",
      link: "/menu#mutton-starters",
    },
    {
      name: "Fish & Prawns",
      description: "Crispy, golden Apollo Fish and crispy deep-fried prawns tossed in spicy red yoghurt marinade.",
      image: "/img/dish3.jpg",
      link: "/menu#fish-prawns-starters",
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-orange-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-brand-orange font-bold text-xs uppercase tracking-widest block mb-2">
            Chef's Recommendations
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-dark tracking-tight">
            Our Specialties
          </h2>
          <div className="w-16 h-1 bg-brand-orange mt-3 mx-auto rounded-full"></div>
        </div>

        {/* Carousel / Grid Wrapper */}
        <div
          className="flex overflow-x-auto md:grid md:grid-cols-3 gap-6 pb-6 md:pb-0 scroll-smooth no-scrollbar snap-x snap-mandatory px-2 md:px-0 -mx-4 md:mx-0"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {specialties.map((dish, index) => (
            <div
              key={index}
              className="min-w-[280px] sm:min-w-[320px] md:min-w-0 snap-start snap-always bg-brand-cream rounded-2xl border border-orange-100/50 shadow-sm overflow-hidden flex flex-col justify-between group hover:shadow-xl hover:shadow-brand-orange/5 hover:border-brand-orange/30 hover:-translate-y-1.5 transition-all duration-300 first:ml-4 md:first:ml-0 last:mr-4 md:last:mr-0"
            >
              {/* Image Frame */}
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-w-768px) 100vw, 33vw"
                />
                {/* Visual warm overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/25 to-transparent"></div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-brand-dark group-hover:text-brand-orange transition-colors duration-200">
                    {dish.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-stone-600 font-medium leading-relaxed">
                    {dish.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-orange-100/50 flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-stone-400">
                    View in Menu
                  </span>
                  <Link
                    href={dish.link}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand-orange text-white shadow-md shadow-brand-orange/20 group-hover:bg-orange-600 transition-colors cursor-pointer"
                  >
                    <svg
                      className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M9 5l7 7-7 7"
                      ></path>
                    </svg>
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Mobile Swipe Indicators */}
        <div className="flex justify-center gap-1.5 mt-4 md:hidden">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-stone-300"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-stone-300"></span>
        </div>

      </div>
    </section>
  );
}
