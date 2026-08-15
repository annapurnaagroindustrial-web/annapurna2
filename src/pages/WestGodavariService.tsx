import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Droplets, Leaf, MapPin, PhoneCall, Sprout, Tractor } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const towns = ["Bhimavaram", "Tadepalligudem", "Tanuku", "Palakollu", "Narasapuram"];
const crops = ["Paddy", "Cocoa", "Oil Palm", "Coconut"];
const equipment = [
  { name: "Agricultural Sprayers", detail: "Tractor-mounted and field spraying equipment for crop protection.", category: "Sprayer", icon: Droplets },
  { name: "Agricultural Pumps", detail: "Pump and spraying solutions for dependable farm water application.", category: "Sprayer", icon: Sprout },
  { name: "Power Weeders", detail: "Compact equipment for weed control and intercultural operations.", category: "Weeder", icon: Leaf },
  { name: "Irrigation Equipment", detail: "Guidance for crop-specific irrigation and water-management requirements.", category: "Sprayer", icon: Tractor },
];

const WestGodavariService = () => {
  const whatsapp = `https://wa.me/919885291682?text=${encodeURIComponent("Hello Annapurna Agro Industries, I need agricultural equipment information for my farm in West Godavari. Please share sprayer, pump, power weeder and irrigation options, pricing and delivery details.")}`;

  return (
    <main className="bg-[#fbfaf6]">
      <section className="border-b border-border bg-primary text-primary-foreground">
        <div className="container max-w-6xl py-12 md:py-20">
          <p className="flex items-center gap-2 text-sm font-bold text-secondary"><MapPin className="h-4 w-4" />Farm equipment service across West Godavari</p>
          <h1 className="mt-4 max-w-4xl text-3xl font-black leading-tight md:text-5xl">Agricultural Equipment in West Godavari, Andhra Pradesh</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-primary-foreground/80 md:text-lg">Explore sprayers, agricultural pumps, power weeders and irrigation equipment for paddy, cocoa, oil palm and coconut farms in Bhimavaram, Tadepalligudem, Tanuku, Palakollu and Narasapuram.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#08a957] px-6 font-bold text-white"><WhatsAppIcon className="h-5 w-5" />Get Price on WhatsApp</a>
            <a href="tel:+919885291682" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 px-6 font-bold"><PhoneCall className="h-5 w-5" />Call +91-9885291682</a>
          </div>
        </div>
      </section>

      <section className="container max-w-6xl py-10 md:py-14">
        <div className="grid gap-7 md:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#a87400]">West Godavari farming needs</p>
            <h2 className="mt-2 text-2xl font-black text-primary md:text-3xl">Equipment Guidance for Major Local Crops</h2>
            <p className="mt-4 leading-7 text-muted-foreground">West Godavari farms have different crop-protection, weed-management and irrigation requirements across the season. Share your crop, acreage, tractor HP and town so our team can recommend suitable equipment and current availability.</p>
            <div className="mt-5 flex flex-wrap gap-2">{crops.map((crop) => <span key={crop} className="rounded-full border border-primary/15 bg-white px-4 py-2 text-sm font-bold text-primary">{crop}</span>)}</div>
          </div>
          <aside className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-black text-primary">Towns We Serve</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">{towns.map((town) => <div key={town} className="flex items-center gap-2 rounded-lg bg-[#eef6f0] px-3 py-3 text-sm font-bold text-[#224532]"><CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />{town}</div>)}</div>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">These are equipment enquiry and delivery service areas. Contact our team to confirm availability for your exact location.</p>
          </aside>
        </div>
      </section>

      <section className="border-y border-border bg-white">
        <div className="container max-w-6xl py-10 md:py-14">
          <div className="text-center"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#a87400]">Recommended categories</p><h2 className="mt-2 text-2xl font-black text-primary md:text-3xl">Farm Machinery for West Godavari</h2></div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {equipment.map(({ name, detail, category, icon: Icon }) => <article key={name} className="flex flex-col rounded-2xl border border-border bg-[#fbfaf6] p-5"><span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="h-6 w-6" /></span><h3 className="mt-4 text-lg font-black text-primary">{name}</h3><p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{detail}</p><Link to={`/shop?category=${encodeURIComponent(category)}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">View equipment <ArrowRight className="h-4 w-4" /></Link></article>)}
          </div>
        </div>
      </section>

      <section className="container max-w-6xl py-10 md:py-14">
        <div className="rounded-3xl bg-[#073d25] px-5 py-8 text-center text-white md:px-10 md:py-12">
          <h2 className="text-2xl font-black md:text-3xl">Need Equipment for Your West Godavari Farm?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/75">Tell us your town, crop, acreage and required equipment. We will help with suitable models, current prices, subsidy guidance and delivery information.</p>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#f5b700] px-7 font-black text-[#143824]"><WhatsAppIcon className="h-5 w-5" />Start Your Enquiry</a>
        </div>
      </section>
    </main>
  );
};

export default WestGodavariService;
