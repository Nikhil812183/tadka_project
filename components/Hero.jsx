import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with optimized Next.js component */}
      <Image
        src="/img/hero.jpg"
        alt="Tadka Biryani House interior and biryani spread"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Dark warm overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-brand-dark/70 z-10"></div>
      
      {/* Visual background accents */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl z-10"></div>

      {/* Content wrapper */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 text-center flex flex-col items-center select-none">
        
        {/* Animated badge */}
        <div className="inline-flex items-center gap-2 bg-brand-orange/20 border border-brand-orange/30 rounded-full py-1.5 px-4 text-xs font-semibold text-brand-orange mb-6 tracking-widest uppercase animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-ping"></span>
          Authentic Telugu Culinary Heritage
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-black tracking-tight text-white drop-shadow-xl leading-tight">
          Tadka Biryani <br />
          <span className="bg-gradient-to-r from-brand-orange via-yellow-400 to-amber-500 bg-clip-text text-transparent">
            House
          </span>
        </h1>

        {/* Subtext */}
        <p className="mt-6 text-base sm:text-xl text-amber-50/95 max-w-2xl font-medium tracking-wide drop-shadow-md leading-relaxed">
          Authentic Hyderabadi Flavors, Served Fresh 🍛
        </p>

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-3 w-40 my-8">
          <div className="h-[1px] bg-gradient-to-r from-transparent to-brand-orange/50 flex-1"></div>
          <svg className="w-4 h-4 text-brand-orange" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"></path>
          </svg>
          <div className="h-[1px] bg-gradient-to-l from-transparent to-brand-orange/50 flex-1"></div>
        </div>

        {/* Call to Action Button */}
        <Link
          href="/menu"
          className="bg-brand-orange hover:bg-orange-600 text-white font-bold text-sm tracking-widest uppercase py-4 px-10 rounded-full shadow-lg shadow-brand-orange/30 hover:shadow-brand-orange/40 hover:scale-105 active:scale-95 transition-all duration-300 border border-brand-orange/10 group cursor-pointer"
        >
          View Our Menu <span className="inline-block transform group-hover:translate-x-1.5 transition-transform duration-200 ml-1.5">→</span>
        </Link>
      </div>

      {/* Bounce scroll helper */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center gap-1.5 text-amber-200/50">
        <span className="text-[10px] uppercase font-bold tracking-widest">Scroll Down</span>
        <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
}
