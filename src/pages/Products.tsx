import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, X, ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";
import ProductCard from "@/components/ProductCard";
import { products, categories, sortOptions, Category } from "@/data/products";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const categoryParam = searchParams.get("category") as Category || "all";
  const searchQuery = searchParams.get("search") || "";
  const sortParam = searchParams.get("sort") || "featured";

  const [selectedCategory, setSelectedCategory] = useState<Category>(categoryParam);
  const [sortBy, setSortBy] = useState(sortParam);

  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Sort
    switch (sortBy) {
      case "newest":
        result = result.filter((p) => p.isNew).concat(result.filter((p) => !p.isNew));
        break;
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      default:
        // Featured: bestsellers first
        result = result.filter((p) => p.isBestseller).concat(result.filter((p) => !p.isBestseller));
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  const handleCategoryChange = (category: Category) => {
    setSelectedCategory(category);
    const newParams = new URLSearchParams(searchParams);
    if (category === "all") {
      newParams.delete("category");
    } else {
      newParams.set("category", category);
    }
    setSearchParams(newParams);
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
    const newParams = new URLSearchParams(searchParams);
    if (sort === "featured") {
      newParams.delete("sort");
    } else {
      newParams.set("sort", sort);
    }
    setSearchParams(newParams);
  };

  return (
    <>
      <Helmet>
        <title>Shop Women's Pants | Tubhyam</title>
        <meta
          name="description"
          content="Browse Tubhyam's complete collection of premium women's pants. Shop jeans, formal trousers, and track pants with free shipping on orders above ₹2000."
        />
      </Helmet>

      <Navbar />
      <Cart />

      <main className="min-h-screen pt-4 pb-16">
        {/* Header */}
        <section className="py-8 md:py-12 border-b border-border/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium">
                {selectedCategory === "all"
                  ? "All Products"
                  : categories.find((c) => c.id === selectedCategory)?.name}
              </h1>
              {searchQuery && (
                <p className="text-muted-foreground mt-2">
                  Showing results for "{searchQuery}"
                </p>
              )}
              <p className="text-muted-foreground mt-2">
                {filteredProducts.length} products found
              </p>
            </motion.div>
          </div>
        </section>

        <div className="container mx-auto px-4">
          {/* Filters bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6 border-b border-border/30">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="sm:hidden flex items-center gap-2 text-sm font-medium"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>

            {/* Desktop category tabs */}
            <div className="hidden sm:flex items-center gap-2 overflow-x-auto">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-sm transition-colors whitespace-nowrap ${
                    selectedCategory === category.id
                      ? "bg-primary text-primary-foreground"
                      : "glass hover:bg-primary/10"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* Sort dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="appearance-none bg-secondary/50 border border-border rounded-sm px-4 py-2 pr-8 text-sm focus:outline-none focus:border-primary cursor-pointer"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-muted-foreground" />
            </div>
          </div>

          {/* Mobile filters */}
          <AnimatePresence>
            {isFilterOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="sm:hidden overflow-hidden border-b border-border/30"
              >
                <div className="py-4 space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        handleCategoryChange(category.id);
                        setIsFilterOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 rounded-sm transition-colors ${
                        selectedCategory === category.id
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-secondary/50"
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Products grid */}
          <div className="py-8">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground mb-4">
                  No products found matching your criteria.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSearchParams({});
                  }}
                  className="btn-outline-premium"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
