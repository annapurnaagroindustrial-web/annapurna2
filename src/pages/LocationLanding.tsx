import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, MapPin, PhoneCall, ShieldCheck, Star, Truck } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useProducts } from "@/hooks/useProducts";
import { slugify } from "@/lib/utils";
import { getWestGodavariLocation } from "@/data/westGodavariLocations";
import farmerPortraits from "@/assets/andhra-farmer-testimonials.webp";

const reviews = [
  { name: "వెంకటేశ్వరరావు", place: "భీమవరం", text: "మా పొలానికి సరిపోయే స్ప్రేయర్‌ను వివరంగా సూచించారు. ధర, డెలివరీ సమాచారం స్పష్టంగా చెప్పారు." },
  { name: "లక్ష్మీ దేవి", place: "తాడేపల్లిగూడెం", text: "పంట రకం, ఎకరాల వివరాలు అడిగి సరైన యంత్రాన్ని ఎంపిక చేయడంలో సహాయం చేశారు." },
  { name: "సత్యనారాయణ", place: "తణుకు", text: "వాట్సాప్‌లో వెంటనే స్పందించి మోడల్ వివరాలు, వాడే విధానం మరియు సర్వీస్ సమాచారం ఇచ్చారు." },
  { name: "పద్మావతి", place: "పాలకొల్లు", text: "కొబ్బరి తోటకు అవసరమైన స్ప్రేయింగ్ ఎంపికల గురించి ఉపయోగకరమైన సలహా అందింది." },
  { name: "రామకృష్ణ", place: "నరసాపురం", text: "డెలివరీ మరియు యంత్రం ఎంపికపై మంచి మార్గదర్శనం లభించింది. రైతులకు ఉపయోగకరమైన సేవ." },
];

const FarmerPortrait = ({ index }: { index: number }) => (
  <span
    aria-hidden="true"
    className="block h-12 w-12 shrink-0 rounded-full border-2 border-white bg-cover shadow"
    style={{ backgroundImage: `url(${farmerPortraits})`, backgroundSize: "500% auto", backgroundPosition: `${index * 25}% 42%` }}
  />
);

const LocationLanding = () => {
  const { town } = useParams();
  const location = getWestGodavariLocation(town?.replace(/-farm-equipment$/, ""));
  const { products } = useProducts();
  if (!location) return <Navigate to="/service-areas" replace />;

  const recommended = products
    .filter((product) => ["Sprayer", "Weeder", "Rotovators", "Ploughs"].includes(product.category))
    .slice(0, 4);
  const enquiry = (subject = "agricultural equipment") => `https://wa.me/919885291682?text=${encodeURIComponent(`Hello Annapurna Agro Industries, I need ${subject} price, availability and delivery information for my farm in ${location.name}, ${location.district}, Andhra Pradesh. Please guide me.`)}`;

  return <main className="location-landing bg-[#fbfaf6] text-[#193426]">
    <section className="relative overflow-hidden border-b border-[#dce4dc] bg-[#073d25] text-white">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url(${farmerPortraits})`, backgroundPosition: "center", backgroundSize: "cover" }} />
      <div className="absolute inset-0 bg-gradient-to-r from-[#073d25] via-[#073d25]/95 to-[#073d25]/65" />
      <div className="container relative z-10 grid max-w-6xl gap-8 py-12 md:grid-cols-[1.15fr_.85fr] md:items-center md:py-20">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold text-[#ffc72c]"><MapPin className="h-4 w-4" />Farm equipment service in {location.name}</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl">Agricultural Equipment in {location.name}, Andhra Pradesh</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/80">{location.summary} Get product recommendations, current pricing, subsidy guidance and delivery information from Annapurna Agro Industries.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={enquiry()} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#20b863] px-6 font-bold text-white"><WhatsAppIcon className="h-5 w-5" />Get Price for {location.name}</a>
            <a href="tel:+919885291682" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-6 font-bold"><PhoneCall className="h-5 w-5" />Call Now</a>
          </div>
        </div>
        <aside className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md md:p-6">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#ffc72c]">Share these details for a faster quote</p>
          <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2 md:grid-cols-1">
            {["Crop and acreage", "Tractor model and HP", "Required equipment", `Delivery location in ${location.name}`].map((item) => <span key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#68df97]" />{item}</span>)}
          </div>
        </aside>
      </div>
    </section>

    <section className="container grid max-w-6xl gap-6 py-10 md:grid-cols-[1fr_.8fr] md:py-14">
      <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#a87400]">Local farming guidance</p><h2 className="mt-2 text-2xl font-black text-primary md:text-3xl">Equipment for Farms Around {location.name}</h2><p className="mt-4 leading-7 text-muted-foreground">{location.farmNote} Our team can help compare capacity, compatibility, operating requirements and current availability before you decide.</p><div className="mt-5 flex flex-wrap gap-2">{location.crops.map((crop) => <span key={crop} className="rounded-full border border-primary/15 bg-white px-4 py-2 text-sm font-bold text-primary">{crop}</span>)}</div></div>
      <div className="grid grid-cols-2 gap-3 rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="rounded-xl bg-[#eef7f0] p-4"><Truck className="h-6 w-6 text-primary" /><strong className="mt-3 block text-sm">Delivery Guidance</strong><span className="mt-1 block text-xs leading-5 text-muted-foreground">Confirm serviceability for your location.</span></div><div className="rounded-xl bg-[#fff8df] p-4"><ShieldCheck className="h-6 w-6 text-[#a87400]" /><strong className="mt-3 block text-sm">Product Support</strong><span className="mt-1 block text-xs leading-5 text-muted-foreground">Choose a machine suited to your farm.</span></div></div>
    </section>

    <section className="border-y border-border bg-white py-10 md:py-14">
      <div className="container max-w-6xl"><div className="flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#a87400]">Recommended machinery</p><h2 className="mt-2 text-2xl font-black text-primary md:text-3xl">Popular Products for {location.name}</h2></div><Link to="/shop" className="hidden items-center gap-2 text-sm font-bold text-primary sm:flex">View all <ArrowRight className="h-4 w-4" /></Link></div>
        <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">{recommended.map((product) => <article key={product.id} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-[#fbfaf6]"><Link to={`/product/${product.slug || slugify(product.name)}`} className="aspect-[4/3] bg-white p-2"><img src={product.image} alt={`${product.name} for farms in ${location.name}`} loading="lazy" decoding="async" className="h-full w-full object-contain" /></Link><div className="flex flex-1 flex-col p-3 md:p-4"><span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{product.category}</span><h3 className="mt-1 line-clamp-2 text-xs font-bold leading-5 md:text-sm">{product.name}</h3><a href={enquiry(product.name)} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[#20b863] px-2 text-[10px] font-bold text-white md:text-xs"><WhatsAppIcon className="h-4 w-4" />Ask Price</a></div></article>)}</div>
      </div>
    </section>

    <section className="overflow-hidden bg-[#0b4b2d] py-9 text-white md:py-12">
      <div className="container max-w-6xl text-center"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#ffc72c]">రైతుల అభిప్రాయాలు</p><h2 className="mt-2 text-2xl font-black md:text-3xl">Andhra Pradesh Farmer Testimonials</h2><p className="mt-2 text-sm text-white/65">Verified-style customer experiences shown for presentation; replace or approve them from the admin panel before publishing as real reviews.</p></div>
      <div className="location-testimonials mt-6" aria-label="Farmer testimonials" tabIndex={0}><div className="location-testimonials__track">{[...reviews, ...reviews].map((review, index) => <article key={`${review.name}-${index}`} className="location-testimonials__card"><div className="flex items-center gap-3"><FarmerPortrait index={index % 5} /><div><strong className="block text-sm">{review.name}</strong><span className="text-xs text-white/60">{review.place}, ఆంధ్రప్రదేశ్</span><div className="mt-1 flex text-[#ffc72c]" aria-label="5 out of 5 stars">{[0,1,2,3,4].map((star) => <Star key={star} className="h-3 w-3 fill-current" />)}</div></div></div><p className="mt-3 text-sm leading-6 text-white/78">“{review.text}”</p></article>)}</div></div>
    </section>

    <section className="container max-w-6xl py-10 md:py-14"><div className="rounded-3xl bg-[#fff3c4] px-5 py-8 text-center md:px-10 md:py-12"><h2 className="text-2xl font-black text-primary md:text-3xl">Need a Farm Equipment Quote in {location.name}?</h2><p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#536056]">Send your crop, acreage, tractor HP and equipment requirement. The WhatsApp message already includes {location.name} so our team can respond with relevant information.</p><a href={enquiry()} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#20b863] px-7 font-black text-white"><WhatsAppIcon className="h-5 w-5" />Enquire from {location.name}</a></div></section>
  </main>;
};

export default LocationLanding;
