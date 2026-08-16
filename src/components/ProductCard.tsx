import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { Product } from "@/data/products";
import { slugify } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { localizeProductName } from "@/lib/productLocalization";
import { trackCommerceLead } from "@/lib/commerceTracking";
import { useSiteTheme } from "@/context/SiteThemeContext";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [secondaryImageFailed, setSecondaryImageFailed] = useState(false);
  const [primaryImageFailed, setPrimaryImageFailed] = useState(false);
  const { language, t } = useLanguage();
  const { showProductPrices } = useSiteTheme();
  const localizedName = localizeProductName(product.name, language);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);
  const showSecondaryImage = isHovered && Boolean(product.image2) && !secondaryImageFailed;
  const categoryFallbacks: Record<string, string> = {
    Rotovators: "/images/categories/rotavators.webp",
    Rotavators: "/images/categories/rotavators.webp",
    Sprayer: "/images/categories/sprayers.webp",
    Sprayers: "/images/categories/sprayers.webp",
    Ploughs: "/images/categories/ploughs.webp",
    Cultivator: "/images/categories/cultivator.webp",
    Cultivators: "/images/categories/cultivator.webp",
    Weeder: "/images/categories/weeder.webp",
    Wheels: "/images/categories/wheels.webp",
    "Baling Machines": "/images/categories/balers.webp",
  };
  const fallbackImage = categoryFallbacks[product.category] || "/images/logo.webp";

  useEffect(() => {
    setPrimaryImageFailed(false);
    setSecondaryImageFailed(false);
  }, [product.image, product.image2]);

  return (
    <div
      className="product-card group flex h-full flex-col overflow-hidden rounded-xl border border-border/60 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-[var(--shadow-card-hover)]"
      style={{ contentVisibility: "auto", containIntrinsicSize: "360px" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="block relative aspect-[4/3] overflow-hidden bg-muted/30">
        <img
          src={primaryImageFailed ? fallbackImage : (showSecondaryImage ? product.image2 : product.image || fallbackImage)}
          alt={`${localizedName} agricultural equipment by Annapurna Agro Industries`}
          width="640"
          height="480"
          className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500 ease-out"
          loading="lazy"
          decoding="async"
          onError={() => {
            if (showSecondaryImage) setSecondaryImageFailed(true);
            else setPrimaryImageFailed(true);
          }}
        />
        <Link
          to={`/product/${product.slug || slugify(product.name)}`}
          aria-label={`View ${localizedName}`}
          className="absolute inset-0 z-10"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-destructive text-destructive-foreground text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
            {product.badge}
          </span>
        )}

        {/* Subtle hover treatment */}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col space-y-3 p-4">
        {/* Category */}
        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {t(`category.${product.category}`, product.category)}
        </span>

        <Link to={`/product/${product.slug || slugify(product.name)}`}>
          <h3 className="text-sm font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors leading-snug mt-1">
            {localizedName}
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

        {showProductPrices && product.price && (
          <div className="flex items-center justify-between gap-2">
            <strong className="text-base font-black text-primary">{formatPrice(product.price)}</strong>
            <span className={`text-[10px] font-bold ${product.inStock ? "text-emerald-700" : "text-amber-700"}`}>
              {product.inStock ? t("product.inStock") : t("product.onRequest")}
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-auto flex pt-1">
          <a
            href={`https://wa.me/919885291682?text=${encodeURIComponent(`Hello Annapurna Agro Industries! I am interested in *${localizedName}*${showProductPrices && product.price ? ` listed at *${formatPrice(product.price)}*` : ""}. Please confirm the price, availability, delivery charges and order details.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCommerceLead({ id: product.id, name: product.name, category: product.category, value: product.price, source: "product_card" })}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#25D366] text-white rounded-lg font-semibold text-xs uppercase tracking-wide hover:opacity-90 active:scale-[0.98] transition-all"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
