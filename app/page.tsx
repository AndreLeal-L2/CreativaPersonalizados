import Hero from "@/components/Hero";
import ProductGallery from "@/components/ProductGallery";
import About from "@/components/About";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <main className="bg-creme">
      <SmoothScroll />
      <Hero />
      <ProductGallery />
      <About />
      <Footer />
    </main>
  );
}
