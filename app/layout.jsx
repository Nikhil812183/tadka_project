import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Tadka Biryani House | Authentic Hyderabadi Flavors",
  description: "Experience the premium taste of authentic Hyderabadi Veg & Non-Veg Biryanis, Starters, and Curries at Tadka Biryani House in Turkayamjal, Hyderabad.",
  keywords: [
    "Tadka Biryani House",
    "Turkayamjal",
    "Hyderabad Restaurant",
    "Telugu Restaurant",
    "Hyderabadi Biryani",
    "Table QR Menu",
    "Naveen Biryani"
  ],
  authors: [{ name: "Naveen", email: "koppulayadamma8@gmail.com" }]
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-brand-cream text-brand-dark flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
