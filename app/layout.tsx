import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollBar } from "@/components/Motion";
import { WaterBackdrop } from "@/components/Water";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-serif" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: { default: "HydraGlow Skin & Beauty Clinic | HydraFacial in Karachi (Demo)", template: "%s | HydraGlow (Demo)" },
  description: "Demo website for a premium skincare clinic: HydraFacial treatments, gallery and appointment request.",
  robots: { index: false, follow: false }, // demo: keep out of search results
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <div className="loader" aria-hidden="true"><span className="serif text-4xl">HydraGlow</span></div>
        <WaterBackdrop />
        <ScrollBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
