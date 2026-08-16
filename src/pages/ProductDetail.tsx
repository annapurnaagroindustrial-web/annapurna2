import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, ChevronLeft, ChevronRight, Expand, Globe2, Headphones, Info, PhoneCall, PlayCircle, ShieldCheck, Star, Tractor, Truck, Users } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { slugify } from "@/lib/utils";
import { getYouTubeEmbedUrl } from "@/lib/youtube";
import { useLanguage } from "@/context/LanguageContext";
import { localizeProductName } from "@/lib/productLocalization";
import { trackCommerceLead } from "@/lib/commerceTracking";
import { products as staticProducts } from "@/data/products";
import { useSiteTheme } from "@/context/SiteThemeContext";

const categoryImageFallback: Record<string, string> = {
  "Baling Machines": "/images/categories/balers.webp",
  "Chaff Cutter": "/images/categories/chaff-cutters.webp",
  "Construction Materials": "/images/categories/construction-equipment.webp",
  Cultivator: "/images/categories/rotavators.webp",
  "Harvester Attachments": "/images/categories/harvester-attachments.webp",
  Ploughs: "/images/categories/ploughs.webp",
  Rotovators: "/images/categories/rotavators.webp",
  "Seed Drilling Equipment": "/images/categories/seed-drills.webp",
  Sprayer: "/images/categories/sprayers.webp",
  Thresher: "/images/categories/thresher.webp",
  Weeder: "/images/categories/weeder.webp",
  Wheels: "/images/categories/wheels.webp",
};

const ProductDetail = () => {
  const { id } = useParams();
  const { products, loading } = useProducts({ immediate: true });
  const { language, t } = useLanguage();
  const { showProductPrices } = useSiteTheme();
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const matchesRoute = (p: (typeof products)[number]) => p.id === id || p.slug === id || slugify(p.name) === id;
  const product = products.find(matchesRoute) || staticProducts.find(matchesRoute);

  // Do not briefly render bundled fallback data while the current Firestore
  // product is loading. This prevents old names, images and features flashing.
  if (loading) {
    return <main className="premium-product-detail bg-[#fbfaf6]" aria-busy="true">
      <section className="container grid min-h-[55vh] max-w-[1180px] animate-pulse gap-7 py-4 lg:grid-cols-[.86fr_1.14fr]">
        <div className="h-[360px] rounded-xl border border-[#ddd9d0] bg-white" />
        <div className="space-y-5 pt-4">
          <div className="h-9 w-3/4 rounded bg-[#e8e5dc]" />
          <div className="h-6 w-32 rounded bg-[#e8e5dc]" />
          <div className="h-24 rounded bg-[#eeece5]" />
          <div className="h-12 rounded bg-[#e8e5dc]" />
        </div>
      </section>
    </main>;
  }

  if (!product) return <main className="grid min-h-[55vh] place-items-center"><div className="text-center"><h1 className="text-2xl font-bold">{t("product.notFound")}</h1><Link to="/shop" className="mt-3 inline-block text-primary underline">{t("product.back")}</Link></div></main>;

  const localizedName = localizeProductName(product.name, language);
  const formattedPrice = showProductPrices && product.price
    ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(product.price)
    : null;
  const fallbackImage = categoryImageFallback[product.category] || "/favicon.png";
  const images = product.images?.length ? product.images : [product.image, ...(product.image2 ? [product.image2] : [])];
  const embed = getYouTubeEmbedUrl(product.youtubeUrl);
  const items = [...images.map(url => ({ type: "image" as const, url })), ...(embed ? [{ type: "video" as const, url: `${embed}?autoplay=${product.videoAutoplay ? 1 : 0}&mute=${product.videoMuted === false ? 0 : 1}&controls=1&playsinline=1&rel=0` }] : [])];
  const current = items[selected] || items[0];
  const related = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
  const fallbackRelated = products.filter(p => p.id !== product.id).slice(0, 4);
  const relatedProducts = related.length >= 4 ? related : fallbackRelated;
  const features = (product.features || [])
    .map((feature) => feature.trim())
    .filter(Boolean)
    .slice(0, 4);
  const specs = [
    [t("product.category"), t(`category.${product.category}`, product.category)], [t("product.model"), localizedName.split(" ").slice(-3).join(" ")],
    [t("product.build"), features[0] || "Heavy Duty"], [t("product.application"), features[1] || "Agriculture"],
    [t("product.operation"), features[2] || "Tractor Compatible"], [t("product.grade"), features[3] || "Professional"],
    [t("product.availability"), product.inStock ? t("product.inStock") : t("product.onRequest")], [t("product.support"), t("product.panIndia")],
  ];
  const whatsappUrl = `https://wa.me/919885291682?text=${encodeURIComponent(`Hello Annapurna Agro Industries! I want to order ${localizedName}${formattedPrice ? ` listed at ${formattedPrice}` : ""}. Please confirm availability, final delivery charges and order details.`)}`;
  const go = (direction: number) => setSelected((selected + direction + items.length) % items.length);

  return <main className="premium-product-detail bg-[#fbfaf6]">
    <section className="container grid max-w-[1180px] gap-7 py-4 lg:grid-cols-[.86fr_1.14fr] lg:py-3">
      <div className="product-gallery self-start rounded-xl border border-[#ddd9d0] bg-white p-3">
        <div className="group relative flex h-[260px] items-center justify-center overflow-hidden rounded-lg bg-white sm:h-[290px] lg:h-[300px]">
          {current?.type === "video" ? <iframe src={current.url} title={`${localizedName} product video`} className="h-full w-full border-0" loading="lazy" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /> : <button className="h-full w-full cursor-zoom-in" onClick={() => setZoomed(true)} aria-label="Zoom product image"><img src={current?.url} alt={`${localizedName} by Annapurna Agro Industries`} className="h-full w-full object-contain p-3 lg:p-7" width="640" height="480" loading="eager" decoding="async" fetchPriority="high" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = fallbackImage; }} /></button>}
          {items.length > 1 && <><button onClick={() => go(-1)} aria-label="Previous image" className="gallery-arrow left-1"><ChevronLeft /></button><button onClick={() => go(1)} aria-label="Next image" className="gallery-arrow right-1"><ChevronRight /></button></>}
        </div>
        <div className="mt-2 flex justify-center gap-2 overflow-x-auto pb-1">
          {items.map((item, i) => <button key={`${item.url}-${i}`} onClick={() => setSelected(i)} className={`h-12 w-16 shrink-0 overflow-hidden rounded-md border-2 bg-white p-1 ${selected === i ? "border-[#f2ae00]" : "border-[#dedbd3]"}`} aria-label={`View item ${i + 1}`}>{item.type === "video" ? <span className="grid h-full place-items-center text-primary"><PlayCircle /></span> : <img src={item.url} alt="" className="h-full w-full object-contain" width="64" height="48" loading="lazy" decoding="async" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = fallbackImage; }} />}</button>)}
        </div>
        {current?.type === "image" && <button onClick={() => setZoomed(true)} className="mx-auto mt-2 flex items-center gap-2 text-xs text-[#696d6b]"><Expand className="h-3.5 w-3.5" /> {t("product.zoom")}</button>}
      </div>

      <div className="pt-1 lg:pl-7">
        <h1 className="text-2xl font-extrabold leading-tight text-[#075c35] sm:text-3xl lg:text-[30px]">{localizedName}</h1>
        <div className="mt-3 flex items-center gap-2"><span className="flex items-center gap-1 rounded bg-[#087243] px-2 py-1 text-sm font-bold text-white">{product.rating}<Star className="h-3.5 w-3.5 fill-white" /></span><span className="text-sm text-[#6d706e]">{product.reviews} {t("product.ratings")}</span></div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {formattedPrice && <p className="text-2xl font-black text-[#123d23]" aria-label={`Price ${formattedPrice}`}>{formattedPrice}</p>}
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${product.inStock ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
            {product.inStock ? t("product.inStock") : t("product.onRequest")}
          </span>
        </div>
        <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#696d6b]">{product.description}</p>
        {features.length > 0 && <>
          <div className="my-4 border-t border-[#ddd9d0]" />
          <h2 className="text-base font-bold text-[#075c35]">{t("product.features")}</h2>
          <div className="mt-3 grid grid-cols-2 gap-x-7 gap-y-3">{features.map(feature => <div key={feature} className="flex items-center gap-2 text-sm text-[#5f6461]"><Check className="h-4 w-4 shrink-0 rounded-full border border-[#0b7043] p-0.5 text-[#0b7043]" />{feature}</div>)}</div>
        </>}
        <div className="mt-5 flex gap-3">
          <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackCommerceLead({ id: product.id, name: product.name, category: product.category, value: product.price, source: "product_detail" })} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#08a957] px-4 font-bold text-white shadow-sm transition hover:bg-[#078b49]" aria-label={`Order ${localizedName} on WhatsApp`}><WhatsAppIcon className="h-5 w-5" /> Order on WhatsApp</a>
          <a href="tel:+919885291682" className="hidden h-12 min-w-40 items-center justify-center gap-2 rounded-lg bg-[#f4b400] px-5 font-bold text-[#123d23] shadow-sm transition hover:bg-[#dda400] lg:flex"><PhoneCall className="h-5 w-5" /> {t("product.callNow")}</a>
        </div>
        <div className="mt-4 grid grid-cols-2 border-y border-[#ddd9d0] py-3 text-[11px] font-semibold text-[#303431] sm:grid-cols-4">
          <span className="trust-chip"><ShieldCheck />{t("header.warranty")}</span><span className="trust-chip"><Truck />{t("header.delivery")}</span><span className="trust-chip"><Headphones />{t("product.support24")}</span><span className="trust-chip"><Tractor />{t("product.govtSubsidy")}</span>
        </div>
        <div className="mt-4"><h2 className="text-base font-bold text-[#075c35]">{t("product.specifications")}</h2><div className="mt-2 grid grid-cols-1 gap-x-7 sm:grid-cols-2">{specs.map(([label,value]) => <div key={label} className="grid grid-cols-[105px_1fr] border-b border-[#dedbd3] py-2 text-xs"><strong className="font-semibold text-[#363a38]">{label}</strong><span className="text-[#555a57]">{value}</span></div>)}</div><p className="mt-3 flex items-center gap-1.5 text-[10px] text-[#777b78]"><Info className="h-3 w-3" /> {t("product.specNote")}</p></div>
      </div>
    </section>

    <section className="border-t border-[#e2dfd7] bg-white py-5"><div className="container grid max-w-[1180px] gap-7 lg:grid-cols-[.43fr_.57fr]">
      <div className="lg:border-r lg:border-[#ddd9d0] lg:pr-7"><h2 className="text-lg font-bold text-[#075c35]">{t("product.why")}</h2><div className="mt-5 grid grid-cols-2 gap-5 text-xs"><div className="why-item"><Users/><span><b>{t("product.trusted")}</b><small>{t("product.trustedText")}</small></span></div><div className="why-item"><ShieldCheck/><span><b>{t("product.reliable")}</b><small>{t("product.reliableText")}</small></span></div><div className="why-item"><Headphones/><span><b>{t("product.expertSupport")}</b><small>{t("product.expertSupportText")}</small></span></div><div className="why-item"><Globe2/><span><b>{t("product.nationwide")}</b><small>{t("product.nationwideText")}</small></span></div></div></div>
      <div><h2 className="mb-4 text-lg font-bold text-[#075c35]">{t("product.youMay")}</h2><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{relatedProducts.map((p,i)=><ProductCard key={p.id} product={p} index={i}/>)}</div></div>
    </div></section>

    {zoomed && current?.type === "image" && <div className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-4" role="dialog" aria-modal="true" onClick={() => setZoomed(false)}><button className="absolute right-5 top-5 text-3xl text-white" aria-label="Close zoom">×</button><img src={current.url} alt={localizedName} className="max-h-[90vh] max-w-[94vw] rounded-xl bg-white object-contain" /></div>}
  </main>;
};

export default ProductDetail;
