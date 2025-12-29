import { motion } from "framer-motion";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  const featuredProducts = products.filter(
    (p) => p.isBestseller || p.isNew
  ).slice(0, 6);

  return (
    <section id="featured-products" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase">
            Handpicked For You
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium mt-3">
            Featured Collection
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Explore our most loved pieces, carefully curated for the modern
            woman who appreciates quality and style.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
