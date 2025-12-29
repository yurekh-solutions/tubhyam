import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/products";
import formalPants1 from "@/assets/products/formal-pants-1.jpg";
import jeans1 from "@/assets/products/jeans-1.jpg";
import trackPants1 from "@/assets/products/track-pants-1.jpg";

const categoryImages: Record<string, string> = {
  jeans: jeans1,
  "formal-pants": formalPants1,
  "track-pants": trackPants1,
};

export default function CategorySection() {
  const displayCategories = categories.filter((cat) => cat.id !== "all");

  return (
    <section className="py-16 md:py-24 bg-gradient-dark">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase">
            Browse By Style
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium mt-3">
            Shop Categories
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {displayCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <Link
                to={`/products?category=${category.id}`}
                className="group block relative overflow-hidden rounded-lg aspect-[3/4]"
              >
                {/* Image */}
                <img
                  src={categoryImages[category.id]}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

                {/* Glassmorphism card */}
                <div className="absolute inset-x-4 bottom-4">
                  <div className="glass-strong rounded-lg p-4 md:p-6 transition-transform duration-500 group-hover:-translate-y-2">
                    <h3 className="font-display text-xl md:text-2xl font-medium text-foreground">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 mb-3">
                      {category.description}
                    </p>
                    <div className="flex items-center gap-2 text-primary text-sm font-medium">
                      <span>Shop Now</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                    </div>
                  </div>
                </div>

                {/* Shine effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
