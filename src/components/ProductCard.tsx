import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag, Eye } from "lucide-react";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="product-card shine">
        {/* Image container */}
        <Link to={`/product/${product.id}`} className="block relative img-zoom aspect-[3/4]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Quick view button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-sm text-sm font-medium"
            >
              <Eye className="w-4 h-4" />
              Quick View
            </motion.div>
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-1 uppercase tracking-wider">
                New
              </span>
            )}
            {product.isBestseller && (
              <span className="bg-foreground text-background text-xs font-bold px-2 py-1 uppercase tracking-wider">
                Bestseller
              </span>
            )}
            {discountPercentage > 0 && (
              <span className="bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 uppercase tracking-wider">
                -{discountPercentage}%
              </span>
            )}
          </div>
        </Link>

        {/* Content */}
        <div className="p-4">
          <Link to={`/product/${product.id}`}>
            <h3 className="font-display text-lg font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          
          <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1 mb-3">
            {product.category.replace("-", " ")}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-semibold text-foreground">
                ₹{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            
            <Link
              to={`/product/${product.id}`}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
