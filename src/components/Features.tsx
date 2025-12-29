import { motion } from "framer-motion";
import { Truck, Shield, Repeat, MessageCircle } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Free delivery on all orders above ₹2000",
  },
  {
    icon: Shield,
    title: "Quality Guarantee",
    description: "Premium fabrics with lasting durability",
  },
  {
    icon: Repeat,
    title: "Easy Returns",
    description: "Hassle-free returns within 7 days",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Support",
    description: "Direct ordering via WhatsApp",
  },
];

export default function Features() {
  return (
    <section className="py-12 md:py-16 border-y border-border/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full glass mx-auto mb-3 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <feature.icon className="w-5 h-5 md:w-6 md:h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-base md:text-lg font-medium text-foreground">
                {feature.title}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
