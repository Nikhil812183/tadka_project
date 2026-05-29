import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MenuTabs from "@/components/MenuTabs";
import { menuData } from "@/data/menu";

export const metadata = {
  title: "Tadka Biryani House | Explore Our Menu",
  description: "View the full premium menu of Tadka Biryani House. Explore authentic Hyderabadi biryanis, curries, and starters. Order at the counter.",
};

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-brand-cream flex flex-col justify-between">
      {/* Global premium Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        
        {/* Page Title & Tagline */}
        <div className="text-center mb-8">
          <span className="text-brand-orange font-bold text-xs uppercase tracking-widest block mb-2">
            Signature Recipes
          </span>
          <h1 className="text-3xl sm:text-5xl font-display font-black text-brand-dark tracking-tight">
            Our Menu
          </h1>
          <div className="w-16 h-1 bg-brand-orange mt-3 mx-auto rounded-full"></div>
        </div>

        {/* Counter Ordering Notice Banner */}
        <div className="max-w-3xl mx-auto mb-10 bg-gradient-to-r from-amber-50 to-orange-50 border border-brand-orange/20 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="w-12 h-12 rounded-full bg-brand-orange/15 flex items-center justify-center text-2xl shrink-0">
            🍛
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-brand-dark uppercase tracking-wider mb-1">
              Order at the Counter
            </h4>
            <p className="text-xs text-stone-600 font-medium leading-relaxed">
              We operate on a direct ordering system. Please browse our specialties below, note down your selections, and place your order directly at the front counter. Thank you!
            </p>
          </div>
        </div>

        {/* Responsive menu categories & item list */}
        <div className="w-full">
          <MenuTabs menuData={menuData} />
        </div>

      </main>

      {/* Global premium Footer */}
      <Footer />
    </div>
  );
}
