import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Target, Leaf, Award, Users, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";
import logo from "@/assets/tubhyam-logo.png";

const values = [
  {
    icon: Heart,
    title: "Quality First",
    description: "We prioritize premium fabrics and meticulous craftsmanship in every piece",
  },
  {
    icon: Target,
    title: "Customer Focused",
    description: "Your satisfaction is our mission, with personalized service on WhatsApp",
  },
  {
    icon: Leaf,
    title: "Sustainable",
    description: "Committed to ethical production and responsible fashion practices",
  },
];

const milestones = [
  {
    year: "2023",
    title: "Brand Launch",
    description: "Tubhyam was founded with a mission to empower women through fashion",
  },
  {
    year: "2024",
    title: "Collection Expansion",
    description: "Launched premium jeans, formal trousers, and track pants collection",
  },
  {
    year: "2024",
    title: "500+ Customers",
    description: "Reached milestone of 500+ happy customers across India",
  },
];

const team = [
  {
    name: "Vision",
    role: "Our Vision",
    description: "To become the go-to brand for elegant, comfortable, and empowering pants for every Indian woman",
  },
  {
    name: "Mission",
    role: "Our Mission",
    description: "Crafting premium women's pants that celebrate individuality while maintaining affordability and accessibility",
  },
  {
    name: "Values",
    role: "Our Values",
    description: "Quality, integrity, customer care, and sustainable practices guide every decision we make",
  },
];

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>About Us | Tubhyam</title>
        <meta
          name="description"
          content="Learn about Tubhyam - a premium women's clothing brand dedicated to crafting elegant and comfortable pants for the modern Indian woman."
        />
      </Helmet>

      <Navbar />
      <Cart />

      <main className="min-h-screen pt-4 pb-16">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 border-b border-border/30 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.1, 0.15, 0.1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-primary/20 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1.1, 1, 1.1],
                opacity: [0.1, 0.15, 0.1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/20 rounded-full blur-3xl"
            />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase">
                Our Story
              </span>
              <h1 className="font-display text-4xl md:text-6xl font-medium mt-3 mb-6">
                Tubhyam
                <span className="block text-gradient">तुम्हारे लिए</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Meaning "For You" in Sanskrit, Tubhyam is a premium women's clothing brand dedicated to crafting elegant, comfortable pants for the modern Indian woman.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Logo + Story Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex justify-center lg:justify-start"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-glow-pulse" />
                  <div className="relative glass-strong rounded-3xl p-12 md:p-16">
                    <img
                      src={logo}
                      alt="Tubhyam Logo"
                      className="w-64 md:w-80 h-auto"
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div>
                  <h2 className="font-display text-3xl md:text-4xl font-medium mb-4">
                    Our Story
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Tubhyam was born from a passionate vision to create clothing that celebrates the modern Indian woman. Every piece in our collection is thoughtfully designed to blend timeless elegance with contemporary style.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We believe that great fashion should be accessible, comfortable, and empowering. Our premium fabrics and meticulous craftsmanship ensure that every Tubhyam piece becomes a wardrobe essential you'll reach for again and again.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    From elegant formal trousers to stylish jeans and cozy track pants, our diverse collection caters to every occasion and mood of the modern woman.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 md:py-24 bg-secondary/20 border-t border-b border-border/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase">
                Why Choose Us
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-medium mt-3">
                Our Core Values
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-strong p-8 rounded-lg text-center group hover:border-primary transition-all"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors">
                      <Icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="font-display text-xl font-medium mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Vision, Mission, Values */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl font-medium">
                Our Commitment
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((item, index) => (
                <motion.div
                  key={item.role}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-strong p-8 rounded-lg"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                    {index === 0 && <Target className="w-6 h-6 text-primary" />}
                    {index === 1 && <Heart className="w-6 h-6 text-primary" />}
                    {index === 2 && <Zap className="w-6 h-6 text-primary" />}
                  </div>
                  <h3 className="font-display text-xl font-medium mb-2">
                    {item.role}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Milestones */}
        <section className="py-16 md:py-24 bg-secondary/20 border-t border-b border-border/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase">
                Journey
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-medium mt-3">
                Our Milestones
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-strong p-8 rounded-lg"
                >
                  <div className="text-4xl font-display font-bold text-gradient mb-2">
                    {milestone.year}
                  </div>
                  <h3 className="font-display text-lg font-medium mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {milestone.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                { value: "500+", label: "Happy Customers" },
                { value: "50+", label: "Premium Styles" },
                { value: "100%", label: "Quality Guaranteed" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-display font-bold text-gradient mb-2">
                    {stat.value}
                  </div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary/20 to-primary/10 border-t border-border/30">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto"
            >
              <h2 className="font-display text-3xl md:text-4xl font-medium mb-6">
                Join the Tubhyam Family
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Discover our premium collection of elegant, comfortable pants designed for the modern Indian woman. Experience quality, style, and empowerment with every piece.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/products" className="btn-premium">
                  Shop Now
                </a>
                <a href="/contact" className="btn-outline-premium">
                  Get in Touch
                </a>
                <a href="mailto:tubhyamofficial@gmail.com" className="btn-outline-premium">
                  Email Us
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
