import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Search, Tractor } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { andhraPradeshServiceAreas, telanganaServiceAreas } from "@/data/serviceAreas";
import { allLocationLandings, getLocationLandingPath } from "@/data/westGodavariLocations";

const LocationGrid = ({ state, locations, query }: { state: string; locations: string[]; query: string }) => {
  const filtered = locations.filter((location) => location.toLowerCase().includes(query.toLowerCase()));
  if (!filtered.length) return null;
  return <section className="rounded-2xl border border-border bg-white p-5 shadow-sm md:p-7">
    <div className="flex flex-wrap items-end justify-between gap-2"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#a87400]">Service coverage</p><h2 className="mt-1 text-2xl font-black text-primary">{state}</h2></div><span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{filtered.length} locations</span></div>
    <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {filtered.map((location, index) => {
        const message = encodeURIComponent(`Hello Annapurna Agro Industries, I need agricultural equipment price and delivery information for ${location}, ${state}.`);
        const matchingLandings = allLocationLandings.filter((item) => item.name === location && (item.state || "Andhra Pradesh") === state);
        const occurrence = locations.slice(0, index).filter((item) => item === location).length;
        const landing = matchingLandings[occurrence] || matchingLandings[0];
        const className = "group flex min-h-12 items-center gap-2 rounded-lg border border-border bg-[#fbfaf6] px-3 py-2 text-sm font-semibold text-[#304b3c] transition hover:border-primary/30 hover:bg-primary/5 hover:text-primary";
        return landing
          ? <Link key={`${location}-${index}`} to={getLocationLandingPath(landing)} className={className}><MapPin className="h-4 w-4 shrink-0 text-[#bd8500]" />{location}</Link>
          : <a key={`${location}-${index}`} href={`https://wa.me/919885291682?text=${message}`} target="_blank" rel="noreferrer" className={className}><MapPin className="h-4 w-4 shrink-0 text-[#bd8500]" />{location}</a>;
      })}
    </div>
  </section>;
};

const ServiceAreas = () => {
  const [query, setQuery] = useState("");
  const total = useMemo(() => andhraPradeshServiceAreas.length + telanganaServiceAreas.length, []);
  return <main className="min-h-screen bg-[#fbfaf6]">
    <section className="border-b border-border bg-primary text-primary-foreground">
      <div className="container max-w-6xl py-12 text-center md:py-16">
        <p className="flex items-center justify-center gap-2 text-sm font-bold text-secondary"><Tractor className="h-4 w-4" />Agricultural equipment service network</p>
        <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-black leading-tight md:text-5xl">Farm Equipment Service Areas in Andhra Pradesh & Telangana</h1>
        <p className="mx-auto mt-5 max-w-3xl leading-7 text-primary-foreground/80">Find sprayers, rotavators, ploughs, cultivators, balers, power weeders and other agricultural machinery with pricing enquiries, subsidy guidance and delivery support across {total} listed towns and farming centres.</p>
        <div className="relative mx-auto mt-7 max-w-xl"><Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your town or service area" className="h-13 w-full rounded-xl border-2 border-white/20 bg-white py-3 pl-12 pr-4 text-sm text-foreground outline-none focus:border-secondary" /></div>
      </div>
    </section>
    <div className="container max-w-6xl space-y-6 py-10 md:py-14">
      <LocationGrid state="Andhra Pradesh" locations={andhraPradeshServiceAreas} query={query} />
      <LocationGrid state="Telangana" locations={telanganaServiceAreas} query={query} />
      <section className="rounded-3xl bg-[#073d25] px-5 py-8 text-center text-white md:p-10"><h2 className="text-2xl font-black">Your Town Is Not Listed?</h2><p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/70">Contact us with your village, mandal, district, crop and equipment requirement. Our team will confirm available delivery and service support.</p><div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row"><a href="https://wa.me/919885291682?text=Hello%20Annapurna%20Agro%20Industries%2C%20I%20need%20farm%20equipment%20delivery%20information%20for%20my%20location." target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#08a957] px-6 font-bold"><WhatsAppIcon className="h-5 w-5" />Ask on WhatsApp</a><Link to="/shop" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 px-6 font-bold">Explore Equipment</Link></div></section>
    </div>
  </main>;
};

export default ServiceAreas;
