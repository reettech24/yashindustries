import About from "@/components/About";
import Contact from "@/components/Contact";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import HomeProducts from "@/components/HomeProducts";
import HowWeWork from "@/components/HowWeWork";
import Navbar from "@/components/Navbar";
import Partners from "@/components/Partners";
import Plant from "@/components/Plant";
import TapeBand from "@/components/TapeBand";
import Testimonials from "@/components/Testimonials";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    path: "/",
    title: "BOPP Tape Manufacturer in Maharashtra | Yash Industries",
    description:
      "Yash Industries is a BOPP tape manufacturer in Maharashtra offering Transparent, Brown, Printed BOPP Tape and BOPP Jumbo Rolls for packaging and industrial applications.",
  }),
  keywords: [
    "BOPP tape manufacturer",
    "BOPP tape manufacturer in Maharashtra",
    "packaging tape manufacturer",
    "BOPP packaging tape",
    "transparent BOPP tape",
    "brown BOPP tape",
    "printed BOPP tape",
    "BOPP jumbo rolls",
    "adhesive tape manufacturer",
    "carton sealing tape",
    "packaging tape supplier Maharashtra",
  ],
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TapeBand />
        <Highlights />
        <About />
        <HomeProducts />
        <Plant />
        <HowWeWork />
        <Testimonials />
        <Partners />
        <Faq />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
