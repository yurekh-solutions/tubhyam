import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Instagram, MapPin, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";
import { INSTAGRAM_URL, PHONE_NUMBER, WHATSAPP_NUMBER } from "@/data/products";

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleWhatsApp = () => {
    const message = "Hi! I have a question about Tubhyam products.";
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Tubhyam</title>
        <meta
          name="description"
          content="Get in touch with Tubhyam. Contact us via WhatsApp, phone, or email for any queries about our women's pants collection."
        />
      </Helmet>

      <Navbar />
      <Cart />

      <main className="min-h-screen pt-4 pb-16">
        {/* Header */}
        <section className="py-12 md:py-16 border-b border-border/30">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase">
                Get In Touch
              </span>
              <h1 className="font-display text-4xl md:text-5xl font-medium mt-3">
                Contact Us
              </h1>
              <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
                Have a question or need assistance? We're here to help! Reach out
                to us through any of the channels below.
              </p>
            </motion.div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact methods */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <h2 className="font-display text-2xl font-medium">
                Reach Out To Us
              </h2>

              <div className="space-y-6">
                {/* WhatsApp */}
                <button
                  onClick={handleWhatsApp}
                  className="w-full glass-strong p-6 rounded-lg flex items-start gap-4 hover:border-primary transition-colors text-left group"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <MessageCircle className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-medium text-foreground">
                      WhatsApp
                    </h3>
                    <p className="text-muted-foreground text-sm mt-1">
                      Chat with us directly for quick responses
                    </p>
                    <p className="text-primary mt-2">{PHONE_NUMBER}</p>
                  </div>
                </button>

                {/* Phone */}
                <a
                  href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                  className="block glass-strong p-6 rounded-lg hover:border-primary transition-colors group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors">
                      <Phone className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-medium text-foreground">
                        Phone
                      </h3>
                      <p className="text-muted-foreground text-sm mt-1">
                        Call us during business hours
                      </p>
                      <p className="text-primary mt-2">{PHONE_NUMBER}</p>
                    </div>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block glass-strong p-6 rounded-lg hover:border-primary transition-colors group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors">
                      <Instagram className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-medium text-foreground">
                        Instagram
                      </h3>
                      <p className="text-muted-foreground text-sm mt-1">
                        Follow us for the latest updates
                      </p>
                      <p className="text-primary mt-2">@tubhyamofficial</p>
                    </div>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:tubhyamofficial@gmail.com"
                  className="block glass-strong p-6 rounded-lg hover:border-primary transition-colors group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors">
                      <Mail className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-medium text-foreground">
                        Email (Gmail)
                      </h3>
                      <p className="text-muted-foreground text-sm mt-1">
                        For quick inquiries and general questions
                      </p>
                      <p className="text-primary mt-2">tubhyamofficial@gmail.com</p>
                    </div>
                  </div>
                </a>

                {/* Email Alternative */}
                <a
                  href="mailto:hello@tubhyam.com"
                  className="block glass-strong p-6 rounded-lg hover:border-primary transition-colors group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors">
                      <Mail className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-medium text-foreground">
                        Email (Support)
                      </h3>
                      <p className="text-muted-foreground text-sm mt-1">
                        For detailed support requests
                      </p>
                      <p className="text-primary mt-2">hello@tubhyam.com</p>
                    </div>
                  </div>
                </a>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="glass-strong p-8 rounded-lg">
                <h2 className="font-display text-2xl font-medium mb-6">
                  About Tubhyam
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Tubhyam (तुम्हारे लिए - "For You") is a premium women's clothing
                  brand dedicated to crafting elegant and comfortable pants for
                  the modern Indian woman. Our collection includes formal
                  trousers, stylish jeans, and comfortable track pants.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  We believe in quality over quantity, ensuring each piece is
                  crafted with care and attention to detail. Our direct ordering
                  system through WhatsApp allows for a personalized shopping
                  experience.
                </p>

                <div className="flex items-start gap-3 pt-6 border-t border-border/30">
                  <MapPin className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-medium text-foreground">Location</h3>
                    <p className="text-muted-foreground text-sm mt-1">
                      Mumbai, Maharashtra, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-strong p-8 rounded-lg">
                <h3 className="font-display text-xl font-medium mb-4">
                  Business Hours
                </h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span className="text-foreground">10:00 AM - 8:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="text-foreground">10:00 AM - 6:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="text-foreground">Closed</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
