import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedDishes from "@/components/FeaturedDishes";
import FindUs from "@/components/FindUs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation header */}
      <Navbar />

      {/* Hero Banner */}
      <main className="flex-1">
        <Hero />
        
        {/* Story Section */}
        <About />

        {/* Featured Special Cards */}
        <FeaturedDishes />

        {/* Map & Contacts */}
        <FindUs />
      </main>

      {/* Global Landing Footer */}
      <Footer />
    </div>
  );
}
