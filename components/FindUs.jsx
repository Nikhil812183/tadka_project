export default function FindUs() {
  return (
    <section
      id="find-us"
      className="bg-brand-cream py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-orange-100"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column: Address & Details */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Header */}
            <div className="mb-8">
              <span className="text-brand-orange font-bold text-xs uppercase tracking-widest block mb-2">
                Visit Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-dark tracking-tight">
                Find Our House
              </h2>
              <div className="w-16 h-1 bg-brand-orange mt-3 rounded-full"></div>
            </div>

            {/* Information List */}
            <div className="space-y-6">
              
              {/* Address */}
              <div className="flex gap-4 items-start">
                <div className="w-9 h-9 rounded-xl bg-orange-100 shrink-0 flex items-center justify-center text-base">
                  📍
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider mb-1">
                    Address
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 font-medium leading-relaxed">
                    Pragathi Nagar, Near JB Cricket Ground,<br />
                    Turkayamjal, Hyderabad, Telangana 501510
                  </p>
                </div>
              </div>

              {/* Owner / Contact */}
              <div className="flex gap-4 items-start">
                <div className="w-9 h-9 rounded-xl bg-orange-100 shrink-0 flex items-center justify-center text-base">
                  📞
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider mb-1">
                    Contact & Owner
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 font-medium leading-normal">
                    Owner: <span className="font-semibold text-brand-dark">Naveen</span>
                  </p>
                  <p className="text-xs sm:text-sm text-stone-600 font-medium mt-1">
                    Email:{" "}
                    <a
                      href="mailto:koppulayadamma8@gmail.com"
                      className="text-brand-orange font-bold hover:underline"
                    >
                      koppulayadamma8@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 items-start">
                <div className="w-9 h-9 rounded-xl bg-orange-100 shrink-0 flex items-center justify-center text-base">
                  🕒
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider mb-1">
                    Hours of Operation
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 font-medium">
                    Monday – Sunday: 11:30 AM – 11:00 PM
                  </p>
                  <p className="text-[10px] text-brand-orange font-semibold mt-1">
                    *Kitchen closes at 10:45 PM
                  </p>
                </div>
              </div>

            </div>

            {/* Google Maps link button */}
            <div className="mt-8">
              <a
                href="https://maps.app.goo.gl/kmbDjsoQ8AEKvKGk7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-dark hover:bg-stone-900 text-white font-bold text-xs uppercase tracking-widest py-3.5 px-6 rounded-full shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                Open in Google Maps
                <svg className="w-3.5 h-3.5 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Google Maps Embed Iframe */}
          <div className="lg:col-span-7 h-[300px] lg:h-auto min-h-[320px] rounded-2xl overflow-hidden border border-orange-100 shadow-lg relative bg-white">
            <iframe
              src="https://maps.google.com/maps?q=Tadka%20Biryani%20House,%20Pragathi%20Nagar,%20Turkayamjal,%20Telangana%20501510&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Tadka Biryani House Location Map"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
