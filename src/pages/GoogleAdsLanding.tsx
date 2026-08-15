import { FormEvent, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Award, CheckCircle2, Headphones, MapPin, PhoneCall, ShieldCheck, Tractor, Truck } from "lucide-react";
import logo from "@/assets/annapurna-agro-industries-logo-128.png";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const equipment = [
  ["Tractor Mounted Sprayers", "Sprayer", "/images/categories/sprayers.webp"],
  ["Rotavators", "Rotovators", "/images/categories/rotavators.webp"],
  ["Ploughs", "Ploughs", "/images/categories/ploughs.webp"],
  ["Cultivators", "Cultivator", "/images/categories/rotavators.webp"],
  ["Balers", "Baling Machines", "/images/categories/balers.webp"],
  ["Seed Drills", "Seed Drilling Equipment", "/images/categories/seed-drills.webp"],
];

const pushLeadEvent = (method: "whatsapp" | "call" | "form", equipmentName = "Agricultural Equipment") => {
  const browserWindow = window as Window & { dataLayer?: Record<string, unknown>[] };
  browserWindow.dataLayer ||= [];
  browserWindow.dataLayer.push({
    event: "generate_lead",
    lead_method: method,
    campaign: "agricultural_equipment_google_ads",
    equipment: equipmentName,
  });
};

const GoogleAdsLanding = () => {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({ name: "", phone: "", district: "", equipment: "Tractor Mounted Sprayer" });
  const campaign = useMemo(() => searchParams.get("utm_campaign") || "Google Ads", [searchParams]);

  const submitLead = (event: FormEvent) => {
    event.preventDefault();
    pushLeadEvent("form", form.equipment);
    const message = encodeURIComponent(`Hello Annapurna Agro Industries,\n\nName: ${form.name}\nPhone: ${form.phone}\nDistrict: ${form.district}\nEquipment required: ${form.equipment}\nCampaign: ${campaign}\n\nPlease share price, availability, subsidy guidance and delivery details.`);
    window.open(`https://wa.me/919885291682?text=${message}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen bg-[#fbfaf5] text-[#193629]">
      <header className="border-b border-[#dfe7df] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Annapurna Agro Industries" width="56" height="56" className="h-11 w-11 object-contain" />
            <span><strong className="block text-sm text-[#075c35]">Annapurna Agro Industries</strong><small className="text-[10px] font-bold uppercase tracking-wider text-[#bd8500]">ISO Certified & Govt. Approved</small></span>
          </Link>
          <a href="tel:+919885291682" onClick={() => pushLeadEvent("call")} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#075c35] px-3 text-sm font-bold text-[#075c35] sm:px-5"><PhoneCall className="h-4 w-4" /><span className="hidden sm:inline">Call:</span> +91-9885291682</a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#073d25] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(245,183,0,.18),transparent_35%)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.05fr_.95fr] md:py-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold"><Tractor className="h-4 w-4 text-[#ffc21a]" />Farm Equipment for Telangana & Andhra Pradesh</p>
            <h1 className="mt-5 text-3xl font-black leading-[1.12] sm:text-4xl lg:text-5xl">Reliable Agricultural Machinery at the Right Price</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/75">Get product guidance, current pricing, eligible subsidy information and doorstep delivery support for sprayers, rotavators, ploughs, cultivators, balers and more.</p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-xs font-semibold sm:flex sm:flex-wrap">
              {["1 Year Warranty", "Doorstep Service", "Expert Guidance", "Pan-India Support"].map((item) => <span key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#ffc21a]" />{item}</span>)}
            </div>
            <div className="mt-7 grid grid-cols-2 gap-2 sm:flex sm:gap-3">
              <a href="#enquiry" className="inline-flex min-h-12 min-w-0 items-center justify-center gap-1.5 rounded-lg bg-[#f5b700] px-3 text-center text-sm font-black text-[#143824] sm:gap-2 sm:px-6 sm:text-base"><span className="sm:hidden">Get Price</span><span className="hidden sm:inline">Get Price & Availability</span><ArrowRight className="h-4 w-4 shrink-0" /></a>
              <a href="https://wa.me/919885291682?text=Hello%20Annapurna%20Agro%20Industries%2C%20I%20need%20agricultural%20equipment%20price%20and%20availability%20details." target="_blank" rel="noreferrer" onClick={() => pushLeadEvent("whatsapp")} className="inline-flex min-h-12 min-w-0 items-center justify-center gap-1.5 rounded-lg border border-white/30 px-3 text-center text-sm font-bold sm:gap-2 sm:px-6 sm:text-base"><WhatsAppIcon className="h-5 w-5 shrink-0" /><span className="sm:hidden">WhatsApp</span><span className="hidden sm:inline">Chat on WhatsApp</span></a>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-3 shadow-2xl shadow-black/30">
            <img src="/images/themes/annapurna-agro-editorial-harvest-tractor-hero.webp" alt="Agricultural tractor and farm equipment from Annapurna Agro Industries" width="900" height="650" fetchPriority="high" decoding="async" className="aspect-[4/3] w-full rounded-xl object-cover" />
          </div>
        </div>
      </section>

      <section className="border-b border-[#dfe7df] bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:grid-cols-4 sm:px-6">
          {[[ShieldCheck, "Trusted Quality"], [Truck, "Doorstep Delivery"], [Award, "1 Year Warranty"], [Headphones, "After-Sales Support"]].map(([Icon, label]) => <div key={String(label)} className="flex min-h-20 items-center justify-center gap-2 border-[#e3e9e3] px-2 text-center text-xs font-bold text-[#075c35] sm:border-r"><Icon className="h-5 w-5 shrink-0 text-[#bd8500]" />{String(label)}</div>)}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
        <div className="text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#a87400]">Choose your equipment</p><h2 className="mt-2 text-2xl font-black text-[#075c35] sm:text-3xl">Popular Farm Machinery</h2><p className="mx-auto mt-2 max-w-2xl text-sm text-[#637168]">Select a category to compare available products and specifications.</p></div>
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {equipment.map(([name, category, image]) => <Link key={name} to={`/shop?category=${encodeURIComponent(category)}`} className="group rounded-xl border border-[#dfe7df] bg-white p-3 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#0b7043]/40 hover:shadow-lg"><img src={image} alt={`${name} agricultural machinery`} width="220" height="165" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-contain" /><h3 className="mt-2 text-xs font-bold text-[#193629] group-hover:text-[#075c35]">{name}</h3></Link>)}
        </div>
      </section>

      <section id="enquiry" className="border-y border-[#dfe7df] bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[.85fr_1.15fr] md:py-14">
          <div className="self-center">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#a87400]">Quick enquiry</p>
            <h2 className="mt-2 text-3xl font-black leading-tight text-[#075c35]">Tell Us What Your Farm Needs</h2>
            <p className="mt-4 leading-7 text-[#637168]">Share your district and equipment requirement. Our team will respond on WhatsApp with suitable models, pricing and delivery details.</p>
            <div className="mt-6 space-y-3 text-sm font-semibold"><p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-[#bd8500]" />Kalwakurthy, Telangana, India</p><p className="flex items-center gap-3"><PhoneCall className="h-5 w-5 text-[#bd8500]" />+91-9885291682</p></div>
          </div>
          <form onSubmit={submitLead} className="grid gap-4 rounded-2xl border border-[#dfe7df] bg-[#fbfaf5] p-5 shadow-lg sm:grid-cols-2 md:p-7">
            <label className="text-xs font-bold text-[#32483c]">Your Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 h-12 w-full rounded-lg border border-[#ced9d0] bg-white px-3 text-sm font-normal outline-none focus:border-[#0b7043]" placeholder="Enter your name" /></label>
            <label className="text-xs font-bold text-[#32483c]">Mobile Number<input required inputMode="tel" pattern="[0-9+ -]{10,15}" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1.5 h-12 w-full rounded-lg border border-[#ced9d0] bg-white px-3 text-sm font-normal outline-none focus:border-[#0b7043]" placeholder="10-digit mobile number" /></label>
            <label className="text-xs font-bold text-[#32483c]">District<input required value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className="mt-1.5 h-12 w-full rounded-lg border border-[#ced9d0] bg-white px-3 text-sm font-normal outline-none focus:border-[#0b7043]" placeholder="Your district" /></label>
            <label className="text-xs font-bold text-[#32483c]">Equipment<select value={form.equipment} onChange={(e) => setForm({ ...form, equipment: e.target.value })} className="mt-1.5 h-12 w-full rounded-lg border border-[#ced9d0] bg-white px-3 text-sm font-normal outline-none focus:border-[#0b7043]">{equipment.map(([name]) => <option key={name}>{name}</option>)}</select></label>
            <button type="submit" className="col-span-full inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#08a957] px-5 font-black text-white transition hover:bg-[#078b49]"><WhatsAppIcon className="h-5 w-5" />Get Details on WhatsApp</button>
            <p className="col-span-full text-center text-[11px] text-[#718078]">By continuing, you agree to be contacted about your equipment enquiry.</p>
          </form>
        </div>
      </section>

      <footer className="bg-[#062f1d] px-4 py-6 text-center text-xs text-white/65"><p>© 2026 Annapurna Agro Industries · ISO Certified & Government Approved</p><p className="mt-1">Kalwakurthy, Telangana · Serving farmers across India</p></footer>

      <div className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-2 gap-2 rounded-2xl border border-[#dce5dd] bg-white/95 p-2 shadow-2xl backdrop-blur md:hidden">
        <a href="tel:+919885291682" onClick={() => pushLeadEvent("call")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#f5b700] text-sm font-black text-[#143824]"><PhoneCall className="h-4 w-4" />Call Now</a>
        <a href="#enquiry" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#08a957] text-sm font-black text-white"><WhatsAppIcon className="h-4 w-4" />Get Price</a>
      </div>
    </main>
  );
};

export default GoogleAdsLanding;
