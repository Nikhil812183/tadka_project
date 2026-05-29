import Link from "next/link";

export default function Header() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-amber-600 via-orange-600 to-red-700 text-white shadow-xl">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 rounded-full bg-yellow-400/20 blur-xl"></div>
      <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 rounded-full bg-red-500/25 blur-2xl"></div>

      <div className="relative max-w-md mx-auto px-5 pt-8 pb-6 flex flex-col items-center text-center">
        {/* Flame / Tadka Badge */}
        <div className="mb-3 flex items-center justify-center w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-inner">
          <svg
            className="w-8 h-8 text-yellow-300 animate-pulse"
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

        {/* Brand Name */}
        <h1 className="text-3xl font-extrabold tracking-tight drop-shadow-md bg-gradient-to-r from-white via-yellow-100 to-amber-100 bg-clip-text text-transparent">
          Tadka Biryani House
        </h1>
        
        {/* Tagline */}
        <p className="mt-1 text-sm font-medium text-orange-100 tracking-wide">
          Authentic Hyderabadi Flavors & Spicy Tadkas
        </p>

        {/* Location Info */}
        <div className="mt-4 flex items-start justify-center gap-2 text-xs text-orange-50 bg-black/15 backdrop-blur-sm rounded-full py-1.5 px-4 border border-white/5">
          <svg
            className="w-3.5 h-3.5 text-yellow-300 shrink-0 mt-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            ></path>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            ></path>
          </svg>
          <span className="text-center font-medium leading-relaxed">
            Near JB Cricket Ground, Turkayamjal, Hyderabad
          </span>
        </div>

        {/* Quick Contact & QR Button */}
        <div className="mt-5 w-full flex items-center justify-between gap-3 text-xs border-t border-white/10 pt-4">
          <a
            href="mailto:koppulayadamma8@gmail.com"
            className="flex items-center gap-2 text-orange-100 hover:text-white transition-colors"
          >
            <svg
              className="w-4 h-4 text-orange-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              ></path>
            </svg>
            <span className="truncate max-w-[170px]">koppulayadamma8@gmail.com</span>
          </a>

          <Link
            href="/qr"
            className="flex items-center gap-1.5 bg-yellow-400 text-orange-950 font-bold px-3 py-1.5 rounded-lg shadow-md hover:bg-yellow-300 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
              ></path>
            </svg>
            <span>Scan QR</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
