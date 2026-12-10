import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import ProductSection from "@/components/ProductSection";
import ProductsOverview from "@/components/ProductsOverview";
import ProductsHero from "@/components/ProductsHero";
import TapeBand from "@/components/TapeBand";
import VendorForm from "@/components/VendorForm";
import { products } from "@/lib/products";
import { breadcrumbLd, pageMetadata, productListLd } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/products",
  title: "BOPP Tapes & Jumbo Rolls – Quality Packaging Solutions | Yash Industries",
  description:
    "Transparent BOPP Tape, Brown BOPP Tape, Printed BOPP Tape and BOPP Jumbo Rolls from Yash Industries, a BOPP packaging tape manufacturer in Jejuri MIDC, Maharashtra.",
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd("/products")} />
      <JsonLd data={productListLd} />
      <Navbar />
      <main className="headings-ink flex-1">
        <ProductsHero />
        <TapeBand />
        <ProductsOverview />
        <div className="relative overflow-x-clip">
          {products.map((p, i) => (
            <ProductSection key={p.slug} product={p} index={i} />
          ))}
        </div>
        <VendorForm />
      </main>
      <Footer />
    </>
  );
}
