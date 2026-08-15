import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, PhoneCall } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { getEquipmentLanding } from "@/data/equipmentLanding";
import { useProducts } from "@/hooks/useProducts";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const EquipmentLandingPage = () => {
  const { slug } = useParams();
  const landing = getEquipmentLanding(slug);
  const { products } = useProducts();

  if (!landing) return <Navigate to="/shop" replace />;

  const matchingProducts = products.filter((product) => landing.categories.includes(product.category));
  const message = encodeURIComponent(`Hello Annapurna Agro Industries, I need price and availability details for ${landing.heading}.`);

  return (
    <main className="min-h-screen bg-[#fbfaf6]">
      <section className="border-b border-border bg-white">
        <div className="container grid max-w-6xl items-center gap-8 py-9 md:grid-cols-[1.25fr_.75fr] md:py-14">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">Farm equipment collection</p>
            <h1 className="max-w-3xl text-3xl font-black leading-tight text-primary md:text-5xl">{landing.heading}</h1>
            <p className="mt-5 max-w-3xl leading-7 text-muted-foreground">{landing.intro}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={`https://wa.me/919885291682?text=${message}`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#08a85a] px-6 font-bold text-white"><WhatsAppIcon className="h-5 w-5" />Get price on WhatsApp</a>
              <a href="tel:+919885291682" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-primary px-6 font-bold text-primary"><PhoneCall className="h-5 w-5" />Call for guidance</a>
            </div>
          </div>
          <img src={landing.image} alt={`${landing.heading} from Annapurna Agro Industries`} width="640" height="480" className="mx-auto aspect-[4/3] max-h-72 w-full object-contain" decoding="async" />
        </div>
      </section>

      <section className="container max-w-6xl py-10 md:py-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-sm font-semibold text-primary">Available equipment</p><h2 className="text-2xl font-black text-foreground md:text-3xl">Compare models and features</h2></div>
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-bold text-primary">View all farm machinery <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="shop-products-grid grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {matchingProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
        <div className="mt-10 grid gap-4 rounded-2xl border border-border bg-white p-5 sm:grid-cols-3 md:p-7">
          {["Product specifications and tractor suitability", "Current price and availability enquiry", "Delivery and eligible subsidy guidance"].map((item) => <div key={item} className="flex items-start gap-3 text-sm font-semibold text-foreground"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{item}</div>)}
        </div>
      </section>
    </main>
  );
};

export default EquipmentLandingPage;
