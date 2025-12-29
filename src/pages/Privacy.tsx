import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";

export default function Privacy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Privacy Policy | Tubhyam</title>
        <meta
          name="description"
          content="Read Tubhyam's privacy policy to understand how we collect, use, and protect your personal information."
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
              <h1 className="font-display text-4xl md:text-5xl font-medium">
                Privacy Policy
              </h1>
              <p className="text-muted-foreground mt-4">
                Last updated: December 2024
              </p>
            </motion.div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto prose prose-invert prose-lg"
          >
            <div className="glass-strong p-8 md:p-12 rounded-lg space-y-8">
              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Introduction
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  At Tubhyam, we are committed to protecting your privacy and
                  ensuring the security of your personal information. This Privacy
                  Policy explains how we collect, use, disclose, and safeguard your
                  information when you visit our website or make a purchase.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Information We Collect
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We collect information you provide directly to us, including:
                </p>
                <ul className="text-muted-foreground space-y-2 list-disc list-inside">
                  <li>Name and contact information (phone number, email)</li>
                  <li>Shipping address for order delivery</li>
                  <li>Order history and preferences</li>
                  <li>Communication history via WhatsApp or email</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  How We Use Your Information
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="text-muted-foreground space-y-2 list-disc list-inside">
                  <li>Process and fulfill your orders</li>
                  <li>Communicate with you about your orders and inquiries</li>
                  <li>Send promotional communications (with your consent)</li>
                  <li>Improve our products and services</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Information Sharing
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We do not sell, trade, or rent your personal information to third
                  parties. We may share your information only with trusted service
                  providers who assist us in operating our business, such as
                  delivery partners, and only to the extent necessary to fulfill
                  your orders.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Data Security
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement appropriate security measures to protect your
                  personal information from unauthorized access, alteration,
                  disclosure, or destruction. However, no method of transmission
                  over the internet is 100% secure, and we cannot guarantee
                  absolute security.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Your Rights
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You have the right to:
                </p>
                <ul className="text-muted-foreground space-y-2 list-disc list-inside">
                  <li>Access the personal information we hold about you</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Opt-out of marketing communications</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Contact Us
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have any questions about this Privacy Policy or our data
                  practices, please contact us via WhatsApp at +91 70393 82706 or
                  email us at hello@tubhyam.com.
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}
