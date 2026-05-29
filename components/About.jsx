import Image from "next/image";

export default function About() {
  return (
    <section
      id="our-story"
      className="bg-brand-cream py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-orange-100"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with offset board frame */}
          <div className="lg:col-span-6 relative flex justify-center">
            {/* Background design accents */}
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-4 border-l-4 border-brand-orange"></div>
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-4 border-r-4 border-brand-orange"></div>
            
            <div className="relative w-full max-w-md h-[300px] sm:h-[400px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/img/about.jpg"
                alt="Traditional Indian chef adding hot tadka spice mix"
                fill
                className="object-cover"
                sizes="(max-w-768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Right Column: Copy and highlights */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Header */}
            <div className="mb-6">
              <span className="text-brand-orange font-bold text-xs uppercase tracking-widest block mb-2">
                A Legacy of Flavors
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-dark tracking-tight">
                Our Story
              </h2>
              <div className="w-16 h-1 bg-brand-orange mt-3 rounded-full"></div>
            </div>

            {/* Description */}
            <div className="space-y-4 text-stone-700 text-sm sm:text-base leading-relaxed font-medium">
              <p>
                At Tadka Biryani House, we believe that true taste is born from tradition. Our journey began with a simple passion: to serve authentic, home-style Hyderabadi cooking that warms the soul and fires up the palate.
              </p>
              <p>
                Every dish is prepared using time-honored recipes passed down through generations. From the slow-cooked 'dum' of our aromatic biryanis to the final sizzling sizzle of our signature 'tadkas', we bring you food that is pure, rich, and unforgettable.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              
              {/* Highlight 1 */}
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left bg-white p-5 rounded-xl border border-orange-100/50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-lg mb-3">
                  🍛
                </div>
                <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                  Authentic Recipes
                </h4>
                <p className="text-[11px] text-stone-500 leading-normal">
                  Time-tested Hyderabadi culinary traditions.
                </p>
              </div>

              {/* Highlight 2 */}
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left bg-white p-5 rounded-xl border border-orange-100/50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-lg mb-3">
                  🌿
                </div>
                <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                  Fresh Ingredients
                </h4>
                <p className="text-[11px] text-stone-500 leading-normal">
                  Hand-selected spices and fresh meats daily.
                </p>
              </div>

              {/* Highlight 3 */}
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left bg-white p-5 rounded-xl border border-orange-100/50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-lg mb-3">
                  ❤️
                </div>
                <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                  Made with Love
                </h4>
                <p className="text-[11px] text-stone-500 leading-normal">
                  Cooked with passion and served with warm hospitality.
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
