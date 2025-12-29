// Product data for Tubhyam Women's Pants Collection
import formalPants1 from "@/assets/products/formal-pants-1.jpg";
import formalPants2 from "@/assets/products/formal-pants-2.jpg";
import formalPants3 from "@/assets/products/formal-pants-3.jpg";
import jeans1 from "@/assets/products/jeans-1.jpg";
import jeans2 from "@/assets/products/jeans-2.jpg";
import jeans3 from "@/assets/products/jeans-3.jpg";
import trackPants1 from "@/assets/products/track-pants-1.jpg";
import trackPants2 from "@/assets/products/track-pants-2.jpg";

export type Category = "all" | "jeans" | "formal-pants" | "track-pants";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  sizes: string[];
  colors: string[];
  material: string;
  inStock: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
}

export const products: Product[] = [
  {
    id: "fp-001",
    name: "Elegance Wide-Leg Trousers",
    category: "formal-pants",
    price: 2499,
    originalPrice: 3499,
    image: formalPants1,
    description: "Sophisticated charcoal grey wide-leg trousers crafted from premium fabric. Features high-waist design with elegant pleats for a refined silhouette. Perfect for office wear and formal occasions.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Charcoal Grey", "Black", "Navy"],
    material: "Premium Polyester Blend",
    inStock: true,
    isBestseller: true,
  },
  {
    id: "fp-002",
    name: "Camel Classic Palazzo",
    category: "formal-pants",
    price: 2799,
    image: formalPants2,
    description: "Timeless camel-toned palazzo pants with a flattering high-waist cut. The flowing silhouette and premium fabric make this piece a wardrobe essential for the modern woman.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Camel", "Beige", "Cream"],
    material: "Cotton Blend",
    inStock: true,
    isNew: true,
  },
  {
    id: "fp-003",
    name: "Navy Executive Trousers",
    category: "formal-pants",
    price: 2999,
    originalPrice: 3999,
    image: formalPants3,
    description: "Commanding navy blue executive trousers with impeccable tailoring. Features crisp pleats and a sleek wide-leg design that transitions effortlessly from boardroom to evening.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Navy Blue", "Black"],
    material: "Wool Blend",
    inStock: true,
  },
  {
    id: "jn-001",
    name: "Azure Wide-Leg Denim",
    category: "jeans",
    price: 2199,
    image: jeans1,
    description: "Classic medium-wash wide-leg jeans with a vintage-inspired high-waist design. Premium denim construction ensures comfort and durability while maintaining a chic silhouette.",
    sizes: ["26", "28", "30", "32", "34"],
    colors: ["Medium Blue", "Light Blue"],
    material: "100% Cotton Denim",
    inStock: true,
    isBestseller: true,
  },
  {
    id: "jn-002",
    name: "Noir Straight-Leg Jeans",
    category: "jeans",
    price: 2399,
    originalPrice: 2999,
    image: jeans2,
    description: "Sleek black straight-leg jeans featuring contrast stitching details. High-waisted fit with a classic cut that pairs perfectly with any top. A must-have staple.",
    sizes: ["26", "28", "30", "32"],
    colors: ["Black", "Charcoal"],
    material: "Stretch Denim",
    inStock: true,
    isNew: true,
  },
  {
    id: "jn-003",
    name: "Vintage Wash Flare Jeans",
    category: "jeans",
    price: 2599,
    image: jeans3,
    description: "Retro-inspired light wash flare jeans with a flattering high-rise fit. The subtle flare creates an elongating effect while the soft denim ensures all-day comfort.",
    sizes: ["26", "28", "30", "32", "34"],
    colors: ["Light Wash", "Medium Wash"],
    material: "Premium Cotton Denim",
    inStock: true,
  },
  {
    id: "tp-001",
    name: "Luxe Black Joggers",
    category: "track-pants",
    price: 1799,
    originalPrice: 2299,
    image: trackPants1,
    description: "Elevated black joggers that blend comfort with style. Features tapered legs with cuffed ankles, elastic waist with drawstring, and premium soft fabric perfect for casual outings.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Charcoal"],
    material: "French Terry Cotton",
    inStock: true,
    isBestseller: true,
  },
  {
    id: "tp-002",
    name: "Cloud Grey Comfort Joggers",
    category: "track-pants",
    price: 1699,
    image: trackPants2,
    description: "Ultra-soft grey joggers designed for maximum comfort without compromising on style. Perfect for lounging at home or running errands in effortless elegance.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Grey", "Navy", "Black"],
    material: "Premium Cotton Blend",
    inStock: true,
    isNew: true,
  },
];

export const categories = [
  { id: "all" as Category, name: "All", description: "Browse our complete collection" },
  { id: "jeans" as Category, name: "Jeans", description: "Premium denim essentials" },
  { id: "formal-pants" as Category, name: "Formal Pants", description: "Elegant workwear" },
  { id: "track-pants" as Category, name: "Track Pants", description: "Comfort meets style" },
];

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
];

export const WHATSAPP_NUMBER = "917039382706";
export const INSTAGRAM_URL = "https://www.instagram.com/tubhyamofficial/";
export const PHONE_NUMBER = "+91 70393 82706";
