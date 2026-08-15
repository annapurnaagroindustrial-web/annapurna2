import { Link, useLocation } from "react-router-dom";
import { ArrowRight, CheckCircle2, MapPin, PhoneCall, Tractor, Truck } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

const stateDetails = {
  telangana: {
    name: "Telangana",
    teluguName: "తెలంగాణ",
    cities: "Hyderabad, Mahbubnagar, Nagarkurnool, Nalgonda, Warangal, Karimnagar and surrounding districts",
    teluguCities: "హైదరాబాద్, మహబూబ్‌నగర్, నాగర్‌కర్నూల్, నల్గొండ, వరంగల్, కరీంనగర్ మరియు పరిసర జిల్లాలు",
  },
  "andhra-pradesh": {
    name: "Andhra Pradesh",
    teluguName: "ఆంధ్రప్రదేశ్",
    cities: "Vijayawada, Guntur, Kurnool, Tirupati, Nellore, Kadapa, Anantapur and surrounding districts",
    teluguCities: "విజయవాడ, గుంటూరు, కర్నూలు, తిరుపతి, నెల్లూరు, కడప, అనంతపురం మరియు పరిసర జిల్లాలు",
  },
} as const;

const StateService = () => {
  const key = useLocation().pathname.includes("andhra-pradesh") ? "andhra-pradesh" : "telangana";
  const state = stateDetails[key];
  const { language } = useLanguage();
  const telugu = language === "te";
  const whatsapp = `https://wa.me/919885291682?text=${encodeURIComponent(`Hello Annapurna Agro Industries, I need agricultural equipment information and delivery support in ${state.name}.`)}`;

  return <main className="bg-[#fbfaf6]">
    <section className="border-b border-border bg-primary text-primary-foreground">
      <div className="container max-w-6xl py-12 md:py-20">
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-secondary"><MapPin className="h-4 w-4" />{telugu ? `${state.teluguName} రైతులకు సేవలు` : `Serving farmers across ${state.name}`}</p>
        <h1 className="max-w-4xl text-3xl font-black leading-tight md:text-5xl">{telugu ? `${state.teluguName}లో వ్యవసాయ యంత్రాలు మరియు ఫార్మ్ పరికరాలు` : `Agricultural Machinery & Farm Equipment in ${state.name}`}</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-primary-foreground/80 md:text-lg">{telugu ? "స్ప్రేయర్లు, రోటావేటర్లు, నాగళ్లు, కల్టివేటర్లు, బేలర్లు మరియు ఇతర నమ్మకమైన వ్యవసాయ పరికరాలకు నిపుణుల మార్గదర్శకత్వం, సబ్సిడీ సమాచారం మరియు డెలివరీ సహాయం పొందండి." : `Explore reliable sprayers, rotavators, ploughs, cultivators, balers and other farm machinery with product guidance, subsidy information and delivery support across ${state.name}.`}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link to="/shop" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-secondary px-6 font-bold text-secondary-foreground">{telugu ? "పరికరాలను చూడండి" : "Explore Equipment"}<ArrowRight className="h-4 w-4" /></Link>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 px-6 font-bold"><WhatsAppIcon className="h-5 w-5" />{telugu ? "వాట్సాప్‌లో అడగండి" : "Enquire on WhatsApp"}</a>
        </div>
      </div>
    </section>

    <section className="container grid max-w-6xl gap-7 py-10 md:grid-cols-3 md:py-16">
      {[
        [Tractor, telugu ? "సరైన పరికరాల ఎంపిక" : "Equipment Guidance", telugu ? "మీ పంట, ట్రాక్టర్ మరియు వ్యవసాయ అవసరాలకు సరైన యంత్రాన్ని ఎంచుకోవడంలో సహాయం." : "Help selecting machinery for your crop, tractor and farming requirements."],
        [Truck, telugu ? "డెలివరీ సహాయం" : "Delivery Support", telugu ? `${state.teluguName}లో అందుబాటులో ఉన్న డెలివరీ వివరాల కోసం మా బృందాన్ని సంప్రదించండి.` : `Contact our team for current delivery options across ${state.name}.`],
        [CheckCircle2, telugu ? "సబ్సిడీ సమాచారం" : "Subsidy Information", telugu ? "అర్హత మరియు ప్రస్తుత ప్రభుత్వ పథకాలపై అందుబాటులో ఉన్న మార్గదర్శకత్వం." : "Available guidance on eligibility and current government agriculture schemes."],
      ].map(([Icon, title, text]) => <article key={String(title)} className="rounded-2xl border border-border bg-white p-6 shadow-sm"><Icon className="h-8 w-8 text-primary" /><h2 className="mt-4 text-xl font-bold text-primary">{String(title)}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{String(text)}</p></article>)}
    </section>

    <section className="border-y border-border bg-white">
      <div className="container grid max-w-6xl gap-8 py-10 md:grid-cols-[1.2fr_.8fr] md:py-14">
        <div><h2 className="text-2xl font-black text-primary">{telugu ? `${state.teluguName} రైతులకు నమ్మకమైన వ్యవసాయ పరికరాలు` : `Farm Equipment Support Across ${state.name}`}</h2><p className="mt-4 leading-7 text-muted-foreground">{telugu ? `${state.teluguCities} ప్రాంతాల నుండి ఉత్పత్తి, ధర, లభ్యత మరియు డెలివరీ వివరాల కోసం రైతులు మరియు వ్యవసాయ వ్యాపారులు మమ్మల్ని సంప్రదించవచ్చు.` : `Farmers and agricultural businesses from ${state.cities} can contact us for product specifications, availability, pricing enquiries and delivery information.`}</p><p className="mt-3 leading-7 text-muted-foreground">{telugu ? "అన్నపూర్ణ అగ్రో ఇండస్ట్రీస్ పనితీరు, మన్నిక మరియు భారతీయ వ్యవసాయ పరిస్థితులకు అనువైన పరికరాలపై దృష్టి పెడుతుంది." : "Annapurna Agro Industries focuses on equipment suited to Indian farming conditions, dependable field performance and practical after-sales guidance."}</p>{state.name === "Andhra Pradesh" && <Link to="/andhra-pradesh/west-godavari-farm-equipment" className="mt-5 inline-flex items-center gap-2 font-bold text-primary">{telugu ? "పశ్చిమ గోదావరి వ్యవసాయ పరికరాలు" : "Farm equipment in West Godavari"}<ArrowRight className="h-4 w-4" /></Link>}</div>
        <aside className="rounded-2xl bg-[#eef6f0] p-6"><h2 className="text-xl font-bold text-primary">{telugu ? "స్థానిక విచారణ సహాయం" : "Local Enquiry Support"}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{telugu ? "మీ జిల్లా, పంట, ట్రాక్టర్ HP మరియు అవసరమైన పరికరాన్ని పంచుకోండి. మా బృందం సరైన ఎంపికలతో స్పందిస్తుంది." : "Share your district, crop, tractor HP and required equipment. Our team will respond with suitable options."}</p><a href="tel:+919885291682" className="mt-5 inline-flex items-center gap-2 font-bold text-primary"><PhoneCall className="h-5 w-5" />+91-9885291682</a></aside>
      </div>
    </section>
  </main>;
};

export default StateService;
