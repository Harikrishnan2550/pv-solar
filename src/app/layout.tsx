import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GlobalSolarBackgroundCanvas from "@/components/layout/GlobalSolarBackgroundCanvas";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import PageLoader from "@/components/layout/PageLoader";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "PV Ongrid Solar | Premier Clean Energy Solutions",
  description: "Official installer of On-Grid, Off-Grid, Hybrid, and Enphase Micro Inverter solar power systems in Power View, Punthalathazham, Kerala.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="antialiased text-slate-100 bg-slate-950 font-sans selection:bg-sky-500 selection:text-white flex flex-col min-h-screen relative overflow-x-hidden">
        {/* Executive Preloader Animation */}
        <PageLoader />

        <SmoothScrollProvider>
          {/* Full-Screen Interactive Animated Background Canvas */}
          <GlobalSolarBackgroundCanvas />

          {/* Global Content Layer */}
          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}