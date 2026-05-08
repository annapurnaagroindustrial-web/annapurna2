import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, Heart, Eye, ShoppingCart } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [secondaryImageFailed, setSecondaryImageFailed] = useState(false);
  const { addToCart } = useCart();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);
  const showSecondaryImage = isHovered && Boolean(product.image2) && !secondaryImageFailed;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group bg-card rounded-xl overflow-hidden border border-border/60 hover:border-primary/30 hover:shadow-[var(--shadow-card-hover)] transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <Link to={`/product/${product.id}`} className="block relative aspect-[4/3] overflow-hidden bg-muted/30">
        <img
          src={showSecondaryImage ? product.image2 : product.image}
          alt={product.name}
          className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500 ease-out"
          loading="lazy"
          onError={() => {
            if (showSecondaryImage) setSecondaryImageFailed(true);
          }}
        />
        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-destructive text-destructive-foreground text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
            {product.badge}
          </span>
        )}

        {/* Hover overlay actions */}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
          <button
            onClick={(e) => { e.preventDefault(); setWishlisted(!wishlisted); }}
            className="p-2 bg-card shadow-md rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <Heart className={`h-4 w-4 ${wishlisted ? "fill-destructive text-destructive" : ""}`} />
          </button>
          <Link
            to={`/product/${product.id}`}
            className="p-2 bg-card shadow-md rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <Eye className="h-4 w-4" />
          </Link>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4 space-y-3">
        {/* Category */}
        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {product.category}
        </span>

        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors leading-snug mt-1">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${i < Math.floor(product.rating) ? "fill-secondary text-secondary" : "text-border"}`}
              />
            ))}
          </div>
          <span className="text-[11px] text-muted-foreground">({product.reviews})</span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <a
            href={`https://wa.me/919052488499?text=${encodeURIComponent(`Hi! I'm interested in *${product.name}* (Category: ${product.category}). Please share more details.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#25D366] text-white rounded-lg font-semibold text-xs uppercase tracking-wide hover:opacity-90 active:scale-[0.98] transition-all"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            WhatsApp
          </a>
          <button
            onClick={() => addToCart(product)}
            className="flex items-center justify-center p-2.5 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 active:scale-[0.98] transition-all"
            title="Add to Cart"
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
