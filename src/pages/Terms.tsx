import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";

export default function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Terms & Conditions | Tubhyam</title>
        <meta
          name="description"
          content="Read Tubhyam's terms and conditions for using our website and purchasing our products."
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
                Terms & Conditions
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
            className="max-w-3xl mx-auto"
          >
            <div className="glass-strong p-8 md:p-12 rounded-lg space-y-8">
              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Acceptance of Terms
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using the Tubhyam website, you accept and agree
                  to be bound by these Terms and Conditions. If you do not agree
                  with any part of these terms, please do not use our website or
                  services.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Products and Pricing
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  All products displayed on our website are subject to
                  availability. Prices are listed in Indian Rupees (INR) and are
                  subject to change without prior notice. We strive to display
                  accurate product images and descriptions, but slight variations
                  may occur.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Ordering Process
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Orders are placed through WhatsApp communication with our team.
                  By placing an order, you agree to:
                </p>
                <ul className="text-muted-foreground space-y-2 list-disc list-inside">
                  <li>Provide accurate contact and shipping information</li>
                  <li>Confirm product details, size, and color before payment</li>
                  <li>Make payment through approved payment methods</li>
                  <li>Accept delivery at the provided address</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Payment Terms
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Payment details will be shared via WhatsApp during the ordering
                  process. We accept UPI, bank transfers, and other payment methods
                  as communicated. Orders are processed upon payment confirmation.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Shipping and Delivery
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We offer free shipping on orders above ₹2000. Standard delivery
                  times are 5-7 business days for most locations in India. Delivery
                  times may vary based on location and other factors. Tracking
                  information will be provided once your order is shipped.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Returns and Exchanges
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We offer returns and exchanges within 7 days of delivery, subject
                  to the following conditions:
                </p>
                <ul className="text-muted-foreground space-y-2 list-disc list-inside">
                  <li>Items must be unworn, unwashed, and in original condition</li>
                  <li>All tags must be intact</li>
                  <li>Return shipping costs are borne by the customer</li>
                  <li>Refunds are processed within 7-10 business days</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Intellectual Property
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  All content on the Tubhyam website, including but not limited to
                  images, text, logos, and designs, is the property of Tubhyam and
                  is protected by copyright laws. Unauthorized use, reproduction,
                  or distribution of this content is prohibited.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Limitation of Liability
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Tubhyam shall not be liable for any indirect, incidental, or
                  consequential damages arising from the use of our website or
                  products. Our liability is limited to the amount paid for the
                  specific product in question.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-medium text-foreground mb-4">
                  Contact Information
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  For any questions regarding these Terms and Conditions, please
                  contact us via WhatsApp at +91 70393 82706 or email us at
                  hello@tubhyam.com.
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
