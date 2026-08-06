import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Shield, Truck, Phone, CheckCircle, ChevronLeft, ChevronRight, PlayCircle, Quote, MapPin } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/ProductCard";
import { motion } from "framer-motion";
import { slugify } from "@/lib/utils";
import { getYouTubeEmbedUrl } from "@/lib/youtube";
import { DEFAULT_TELUGU_TESTIMONIALS } from "@/data/testimonials";
import { useLanguage } from "@/context/LanguageContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { products } = useProducts();
  const { t, language } = useLanguage();
  const product = products.find((p) => p.id === id || (p.slug && p.slug === id) || slugify(p.name) === id);

  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-bold text-foreground mb-4">Product not found</p>
          <Link to="/shop" className="text-primary hover:underline">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const localizedDescription = language === "en" ? product.description : {
    te: `${product.name} రైతుల రోజువారీ అవసరాలకు అనుగుణంగా రూపొందించిన మన్నికైన ${t(`category.${product.category}`, product.category)} పరికరం. ధర, లభ్యత మరియు సబ్సిడీ వివరాల కోసం మమ్మల్ని సంప్రదించండి.`,
    hi: `${product.name} किसानों की रोज़मर्रा की जरूरतों के लिए बनाया गया मजबूत ${t(`category.${product.category}`, product.category)} उपकरण है। कीमत, उपलब्धता और सब्सिडी की जानकारी के लिए हमसे संपर्क करें।`,
    kn: `${product.name} ರೈತರ ದೈನಂದಿನ ಅಗತ್ಯಗಳಿಗೆ ವಿನ್ಯಾಸಗೊಳಿಸಿದ ಬಾಳಿಕೆಯ ${t(`category.${product.category}`, product.category)} ಉಪಕರಣವಾಗಿದೆ. ಬೆಲೆ, ಲಭ್ಯತೆ ಮತ್ತು ಸಬ್ಸಿಡಿ ವಿವರಗಳಿಗೆ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.`,
  }[language];

  const localizedFeatures = language === "en" ? product.features : ({
    te: ["మన్నికైన నాణ్యమైన నిర్మాణం", "భారతీయ వ్యవసాయ పరిస్థితులకు అనుకూలం", "సులభమైన వినియోగం మరియు నిర్వహణ", "సర్వీస్ మరియు విడిభాగాల సహాయం"],
    hi: ["मजबूत और गुणवत्तापूर्ण निर्माण", "भारतीय खेती की परिस्थितियों के अनुकूल", "आसान उपयोग और रखरखाव", "सेवा और स्पेयर पार्ट सहायता"],
    kn: ["ಬಾಳಿಕೆಯ ಗುಣಮಟ್ಟದ ನಿರ್ಮಾಣ", "ಭಾರತೀಯ ಕೃಷಿ ಪರಿಸ್ಥಿತಿಗಳಿಗೆ ಸೂಕ್ತ", "ಸುಲಭ ಬಳಕೆ ಮತ್ತು ನಿರ್ವಹಣೆ", "ಸೇವೆ ಮತ್ತು ಬಿಡಿಭಾಗಗಳ ಬೆಂಬಲ"],
  } as const)[language];

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [product.image, ...(product.image2 ? [product.image2] : [])];

  const youtubeEmbedUrl = getYouTubeEmbedUrl(product.youtubeUrl);
  const videoSrc = youtubeEmbedUrl
    ? `${youtubeEmbedUrl}?autoplay=${product.videoAutoplay ? 1 : 0}&mute=${product.videoMuted === false ? 0 : 1}&controls=1&playsinline=1&rel=0`
    : null;
  const imageItems = images.map((url) => ({ type: "image" as const, url }));
  const videoItem = videoSrc ? { type: "video" as const, url: videoSrc } : null;
  const galleryItems = videoItem && product.videoAutoplay
    ? [videoItem, ...imageItems]
    : [...imageItems, ...(videoItem ? [videoItem] : [])];

  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const testimonials = product.testimonials?.length ? product.testimonials : DEFAULT_TELUGU_TESTIMONIALS;
  const scrollingTestimonials = [...testimonials, ...testimonials];

  const whatsappUrl = `https://wa.me/919885291682?text=${encodeURIComponent(`Hi! I'm interested in *${product.name}* (Category: ${product.category}).\n\nFeatures: ${product.features.join(', ')}\n\nPlease share pricing and availability details.`)}`;

  return (
    <main className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-card border-b border-border">
        <div className="container py-3 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link> /{" "}
          <Link to="/shop" className="hover:text-foreground">Shop</Link> /{" "}
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-foreground">{product.category}</Link> /{" "}
          <span className="text-foreground font-medium">{product.name}</span>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Images */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className={`bg-card border border-border rounded-xl overflow-hidden relative flex items-center justify-center transition-all duration-300 group/gallery w-full ${
              galleryItems[selectedImage]?.type === "video" ? "aspect-video" : "h-[320px] md:h-auto md:aspect-square"
            }`}>
              {galleryItems[selectedImage]?.type === "video" ? (
                <iframe
                  src={galleryItems[selectedImage].url}
                  title={`${product.name} product video`}
                  className="absolute inset-0 h-full w-full border-0"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <img
                  src={galleryItems[selectedImage]?.url}
                  alt={`${product.name} farm equipment front view`}
                  width="900"
                  height="900"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-contain p-2 md:p-4"
                />
              )}

              {/* Side Navigation Buttons */}
              {galleryItems.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedImage((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-background/80 hover:bg-background border border-border rounded-full shadow-md text-foreground opacity-0 group-hover/gallery:opacity-100 transition-opacity duration-300 z-10"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedImage((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-background/80 hover:bg-background border border-border rounded-full shadow-md text-foreground opacity-0 group-hover/gallery:opacity-100 transition-opacity duration-300 z-10"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
            {galleryItems.length > 1 && (
              <div className="flex flex-wrap gap-2 md:gap-3">
                {galleryItems.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-colors relative flex items-center justify-center bg-card ${
                      selectedImage === i ? "border-secondary" : "border-border"
                    }`}
                  >
                    {item.type === "video" ? (
                      <span className="flex h-full w-full flex-col items-center justify-center bg-muted text-primary">
                        <PlayCircle className="h-7 w-7 md:h-8 md:w-8" />
                        <span className="mt-1 text-[9px] font-bold uppercase md:text-[10px]">Video</span>
                      </span>
                    ) : (
                      <img
                        src={item.url}
                        alt={`${product.name} additional product view ${i + 1}`}
                        width="160"
                        height="160"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain p-1"
                      />
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Mobile-only action buttons after image */}
            <div className="flex md:hidden">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {t("product.enquire")}
              </a>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
            {product.badge && (
              <span className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-bold rounded">
                {product.badge}
              </span>
            )}
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-accent text-accent-foreground px-2 py-1 rounded text-sm font-bold">
                <span>{product.rating}</span>
                <Star className="h-4 w-4 fill-current" />
              </div>
              <span className="text-sm text-muted-foreground">{product.reviews} {language === "te" ? "రేటింగ్‌లు మరియు సమీక్షలు" : language === "hi" ? "रेटिंग और समीक्षाएं" : language === "kn" ? "ರೇಟಿಂಗ್ ಮತ್ತು ವಿಮರ್ಶೆಗಳು" : "ratings & reviews"}</span>
            </div>


            {/* Description */}
            <p className="text-muted-foreground leading-relaxed">{localizedDescription}</p>

            {/* Features */}
            <div>
              <h3 className="font-semibold text-foreground mb-2">{t("product.features")}</h3>
              <ul className="space-y-1.5">
                {localizedFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-accent shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons - desktop only */}
            <div className="hidden md:flex">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {t("product.enquire")}
              </a>
            </div>

            {/* Trust */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
              {[
                { icon: Shield, label: t("header.warranty") },
                { icon: Truck, label: t("header.delivery") },
                { icon: Phone, label: language === "te" ? "24/7 సహాయం" : language === "hi" ? "24/7 सहायता" : language === "kn" ? "24/7 ಸಹಾಯ" : "24/7 Support" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1 text-center">
                  <Icon className="h-5 w-5 text-accent" />
                  <span className="text-xs text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Telugu farmer testimonials */}
        <section className="product-testimonials mt-14 overflow-hidden rounded-2xl border border-border bg-primary py-8 text-primary-foreground md:mt-16 md:py-10" aria-labelledby="farmer-testimonials-title">
          <div className="container mb-6 flex flex-col gap-2 px-5 md:mb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-secondary">{t("product.testimonials")}</p>
              <h2 id="farmer-testimonials-title" className="text-lg font-bold md:text-xl">{t("product.testimonials")}</h2>
            </div>
            <p className="max-w-md text-xs text-primary-foreground/75">{t("product.testimonialText")}</p>
          </div>

          <div className="product-testimonials__viewport" tabIndex={0} aria-label="Telugu farmer testimonials. Animation pauses when focused or hovered.">
            <div className="product-testimonials__track">
              {scrollingTestimonials.map((testimonial, index) => (
                <article
                  key={`${testimonial.name}-${index}`}
                  className="product-testimonials__card"
                  lang="te"
                  aria-hidden={index >= testimonials.length}
                >
                  <div className="flex items-start justify-between gap-3">
                    <Quote className="h-8 w-8 fill-secondary/20 text-secondary" />
                    <div className="flex" aria-label={`${testimonial.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className={`h-3.5 w-3.5 ${star <= testimonial.rating ? "fill-secondary text-secondary" : "text-primary-foreground/25"}`} />
                      ))}
                    </div>
                  </div>
                  <p className="mt-4 line-clamp-4 min-h-[6.5rem] text-[15px] leading-7 text-primary-foreground/90">“{testimonial.message}”</p>
                  <div className="mt-5 border-t border-primary-foreground/15 pt-4">
                    <p className="font-bold text-primary-foreground">{testimonial.name}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-primary-foreground/65">
                      <MapPin className="h-3.5 w-3.5 text-secondary" />
                      {testimonial.location}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-foreground mb-6">{t("product.related")}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>

    </main>
  );
};

export default ProductDetail;
