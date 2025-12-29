import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Menu, X, Instagram, Phone } from "lucide-react";
import { useCart } from "@/store/cartStore";
import logo from "@/assets/tubhyam-logo.png";
import { INSTAGRAM_URL, PHONE_NUMBER } from "@/data/products";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/products?category=jeans", label: "Jeans" },
  { href: "/products?category=formal-pants", label: "Formal" },
  { href: "/products?category=track-pants", label: "Track Pants" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const { toggleCart, getItemCount } = useCart();
  const itemCount = getItemCount();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <>
      {/* Top bar */}
      <div className="bg-secondary/50 backdrop-blur-sm border-b border-border/50">
        <div className="container mx-auto px-4 py-2 flex items-center justify-between text-xs md:text-sm">
          <div className="flex items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
            >
              <Instagram className="w-3 h-3 md:w-4 md:h-4" />
              <span className="hidden sm:inline">@tubhyamofficial</span>
            </a>
            <a
              href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
              className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone className="w-3 h-3 md:w-4 md:h-4" />
              <span className="hidden sm:inline">{PHONE_NUMBER}</span>
            </a>
          </div>
          <p className="text-muted-foreground">Free Shipping on Orders ₹2000+</p>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="sticky top-0 z-50 glass-strong">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative w-16 md:w-20 h-16 md:h-20 flex items-center justify-center ">
                {/* Animated glow background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-primary/60 rounded-full blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-300 group-hover:scale-110" />
                {/* Main container */}
                <div className="relative flex items-center justify-center rounded-full w-full h-full bg-gradient-to-br from-primary/40 to-transparent backdrop-blur-xl border border-primary/30 group-hover:border-primary/60 shadow-2xl transition-all duration-300 group-hover:scale-105">
                  <img src={logo} alt="Tubhyam" className="h-12 md:h-16 w-auto rounded-full drop-shadow-lg" />
                </div>
              </div>
            </Link>

            {/* Desktop navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`link-underline text-sm font-medium tracking-wide uppercase transition-colors ${
                    location.pathname === link.href
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2 md:gap-4">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-foreground hover:text-primary transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={toggleCart}
                className="p-2 text-foreground hover:text-primary transition-colors relative"
              >
                <ShoppingBag className="w-5 h-5" />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search overlay */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute inset-x-0 top-full glass-strong border-t border-border/50"
            >
              <div className="container mx-auto px-4 py-4">
                <form onSubmit={handleSearch} className="flex items-center gap-4">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for pants, jeans, formal wear..."
                    className="flex-1 bg-transparent border-b border-border focus:border-primary outline-none py-2 text-foreground placeholder:text-muted-foreground"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="btn-premium text-sm py-2 px-6"
                  >
                    Search
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    className="p-2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden glass-strong border-t border-border/50 overflow-hidden"
            >
              <div className="container mx-auto px-4 py-4">
                <div className="flex flex-col gap-2">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        to={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`block py-3 text-lg font-display tracking-wide ${
                          location.pathname === link.href
                            ? "text-primary"
                            : "text-foreground"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
