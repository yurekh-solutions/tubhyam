import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import logo from "@/assets/tubhyam-logo.png";

export default function AboutPreview() {
  return (
    <section className="py-16 md:py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase">
              Our Story
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium mt-3 mb-6">
              Crafted For The
              <span className="block text-gradient">Modern Woman</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Tubhyam – meaning "For You" in Sanskrit – was born from a passion
              for creating clothing that celebrates the modern Indian woman.
              Every piece in our collection is thoughtfully designed to blend
              timeless elegance with contemporary style.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We believe that great fashion should be accessible, comfortable,
              and empowering. Our premium fabrics and meticulous craftsmanship
              ensure that every Tubhyam piece becomes a wardrobe essential you'll
              reach for again and again.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
            >
              Learn More About Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-glow-pulse" />
              <div className="relative glass-strong rounded-3xl p-8 md:p-12">
                <img
                  src={logo}
                  alt="Tubhyam Logo"
                  className="w-48 md:w-64 h-auto float"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
