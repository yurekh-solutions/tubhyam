import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import FeaturedProducts from "@/components/FeaturedProducts";
import Features from "@/components/Features";
import Newsletter from "@/components/Newsletter";
import AboutPreview from "@/components/AboutPreview";

export default function Index() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Helmet>
        <title>Tubhyam - Premium Women's Pants | तुम्हारे लिए</title>
        <meta
          name="description"
          content="Discover Tubhyam's premium collection of women's pants - from elegant formal trousers to comfortable track pants. Quality fabrics, timeless designs. Shop now!"
        />
      </Helmet>

      <Navbar />
      <Cart />

      <main>
        <Hero />
        <Features />
        <CategorySection />
        <FeaturedProducts />
        <AboutPreview />
        <Newsletter />
      </main>

      <Footer />
    </>
  );
}
