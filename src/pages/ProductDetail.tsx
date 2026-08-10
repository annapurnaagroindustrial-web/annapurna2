import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, ChevronLeft, ChevronRight, Expand, Globe2, Headphones, Info, PhoneCall, PlayCircle, ShieldCheck, Star, Tractor, Truck, Users } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { slugify } from "@/lib/utils";
import { getYouTubeEmbedUrl } from "@/lib/youtube";
import { useLanguage } from "@/context/LanguageContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { products } = useProducts();
  const { t } = useLanguage();
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const product = products.find((p) => p.id === id || p.slug === id || slugify(p.name) === id);

  if (!product) return <main className="grid min-h-[55vh] place-items-center"><div className="text-center"><h1 className="text-2xl font-bold">Product not found</h1><Link to="/shop" className="mt-3 inline-block text-primary underline">Back to shop</Link></div></main>;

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
    ["Category", product.category], ["Model", product.name.split(" ").slice(-3).join(" ")],
    ["Build", features[0] || "Heavy Duty"], ["Application", features[1] || "Agriculture"],
    ["Operation", features[2] || "Tractor Compatible"], ["Grade", features[3] || "Professional"],
    ["Availability", product.inStock ? "In Stock" : "On Request"], ["Support", "Pan India Service"],
  ];
  const whatsappUrl = `https://wa.me/919885291682?text=${encodeURIComponent(`Hello Annapurna Agro Industries! I am interested in ${product.name}. Please share price, subsidy, availability and delivery details.`)}`;
  const go = (direction: number) => setSelected((selected + direction + items.length) % items.length);

  return <main className="premium-product-detail bg-[#fbfaf6]">
    <section className="container grid max-w-[1180px] gap-7 py-4 lg:grid-cols-[.86fr_1.14fr] lg:py-3">
      <div className="product-gallery self-start rounded-xl border border-[#ddd9d0] bg-white p-3">
        <div className="group relative flex h-[260px] items-center justify-center overflow-hidden rounded-lg bg-white sm:h-[290px] lg:h-[300px]">
          {current?.type === "video" ? <iframe src={current.url} title={`${product.name} product video`} className="h-full w-full border-0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /> : <button className="h-full w-full cursor-zoom-in" onClick={() => setZoomed(true)} aria-label="Zoom product image"><img src={current?.url} alt={`${product.name} by Annapurna Agro Industries`} className="h-full w-full object-contain p-3 lg:p-7" /></button>}
          {items.length > 1 && <><button onClick={() => go(-1)} aria-label="Previous image" className="gallery-arrow left-1"><ChevronLeft /></button><button onClick={() => go(1)} aria-label="Next image" className="gallery-arrow right-1"><ChevronRight /></button></>}
        </div>
        <div className="mt-2 flex justify-center gap-2 overflow-x-auto pb-1">
          {items.map((item, i) => <button key={`${item.url}-${i}`} onClick={() => setSelected(i)} className={`h-12 w-16 shrink-0 overflow-hidden rounded-md border-2 bg-white p-1 ${selected === i ? "border-[#f2ae00]" : "border-[#dedbd3]"}`} aria-label={`View item ${i + 1}`}>{item.type === "video" ? <span className="grid h-full place-items-center text-primary"><PlayCircle /></span> : <img src={item.url} alt="" className="h-full w-full object-contain" />}</button>)}
        </div>
        {current?.type === "image" && <button onClick={() => setZoomed(true)} className="mx-auto mt-2 flex items-center gap-2 text-xs text-[#696d6b]"><Expand className="h-3.5 w-3.5" /> Click image to zoom</button>}
      </div>

      <div className="pt-1 lg:pl-7">
        <h1 className="text-2xl font-extrabold leading-tight text-[#075c35] sm:text-3xl lg:text-[30px]">{product.name}</h1>
        <div className="mt-3 flex items-center gap-2"><span className="flex items-center gap-1 rounded bg-[#087243] px-2 py-1 text-sm font-bold text-white">{product.rating}<Star className="h-3.5 w-3.5 fill-white" /></span><span className="text-sm text-[#6d706e]">{product.reviews} ratings & reviews</span></div>
        <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#696d6b]">{product.description}</p>
        {features.length > 0 && <>
          <div className="my-4 border-t border-[#ddd9d0]" />
          <h2 className="text-base font-bold text-[#075c35]">Key Features</h2>
          <div className="mt-3 grid grid-cols-2 gap-x-7 gap-y-3">{features.map(feature => <div key={feature} className="flex items-center gap-2 text-sm text-[#5f6461]"><Check className="h-4 w-4 shrink-0 rounded-full border border-[#0b7043] p-0.5 text-[#0b7043]" />{feature}</div>)}</div>
        </>}
        <div className="mt-5 flex gap-3">
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#08a957] px-4 font-bold text-white shadow-sm transition hover:bg-[#078b49]"><WhatsAppIcon className="h-5 w-5" /> Enquire on WhatsApp</a>
          <a href="tel:+919885291682" className="hidden h-12 min-w-40 items-center justify-center gap-2 rounded-lg bg-[#f4b400] px-5 font-bold text-[#123d23] shadow-sm transition hover:bg-[#dda400] lg:flex"><PhoneCall className="h-5 w-5" /> Call Now</a>
        </div>
        <div className="mt-4 grid grid-cols-2 border-y border-[#ddd9d0] py-3 text-[11px] font-semibold text-[#303431] sm:grid-cols-4">
          <span className="trust-chip"><ShieldCheck />1 Year Warranty</span><span className="trust-chip"><Truck />Door Step Service</span><span className="trust-chip"><Headphones />24/7 Support</span><span className="trust-chip"><Tractor />Govt. Subsidy</span>
        </div>
        <div className="mt-4"><h2 className="text-base font-bold text-[#075c35]">Specifications</h2><div className="mt-2 grid grid-cols-1 gap-x-7 sm:grid-cols-2">{specs.map(([label,value]) => <div key={label} className="grid grid-cols-[105px_1fr] border-b border-[#dedbd3] py-2 text-xs"><strong className="font-semibold text-[#363a38]">{label}</strong><span className="text-[#555a57]">{value}</span></div>)}</div><p className="mt-3 flex items-center gap-1.5 text-[10px] text-[#777b78]"><Info className="h-3 w-3" /> Specifications are indicative and subject to change without prior notice.</p></div>
      </div>
    </section>

    <section className="border-t border-[#e2dfd7] bg-white py-5"><div className="container grid max-w-[1180px] gap-7 lg:grid-cols-[.43fr_.57fr]">
      <div className="lg:border-r lg:border-[#ddd9d0] lg:pr-7"><h2 className="text-lg font-bold text-[#075c35]">Why Annapurna Agro?</h2><div className="mt-5 grid grid-cols-2 gap-5 text-xs"><div className="why-item"><Users/><span><b>Trusted by Farmers</b><small>Serving thousands of farmers across India.</small></span></div><div className="why-item"><ShieldCheck/><span><b>Reliable Machines</b><small>High performance and long durability.</small></span></div><div className="why-item"><Headphones/><span><b>Expert Support</b><small>Guidance from experts at every step.</small></span></div><div className="why-item"><Globe2/><span><b>Nationwide Reach</b><small>Strong service network across India.</small></span></div></div></div>
      <div><h2 className="mb-4 text-lg font-bold text-[#075c35]">You May Also Like</h2><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{relatedProducts.map((p,i)=><ProductCard key={p.id} product={p} index={i}/>)}</div></div>
    </div></section>

    {zoomed && current?.type === "image" && <div className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-4" role="dialog" aria-modal="true" onClick={() => setZoomed(false)}><button className="absolute right-5 top-5 text-3xl text-white" aria-label="Close zoom">×</button><img src={current.url} alt={product.name} className="max-h-[90vh] max-w-[94vw] rounded-xl bg-white object-contain" /></div>}
  </main>;
};

export default ProductDetail;
