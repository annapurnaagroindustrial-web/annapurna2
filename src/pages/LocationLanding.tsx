import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, MapPin, PhoneCall, ShieldCheck, Star, Truck } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useProducts } from "@/hooks/useProducts";
import { slugify } from "@/lib/utils";
import { getLocationLanding } from "@/data/westGodavariLocations";
import farmerPortraits from "@/assets/andhra-farmer-testimonials.webp";
import { useLanguage, type SiteLanguage } from "@/context/LanguageContext";
import { localizeProductName } from "@/lib/productLocalization";

const categoryFallbacks: Record<string, string> = {
  Sprayer: "/images/categories/sprayers.webp",
  Rotovators: "/images/categories/rotavators.webp",
  Weeder: "/images/categories/weeder.webp",
  Wheels: "/images/categories/wheels.webp",
  Ploughs: "/images/categories/ploughs.webp",
  "Seed Drilling Equipment": "/images/categories/seed-drills.webp",
};

const landingCopy: Record<SiteLanguage, Record<string, string>> = {
  en: {
    service: "Farm equipment service in", title: "Agricultural Equipment in", state: "Andhra Pradesh", hero: "Get product recommendations, current pricing, subsidy guidance and delivery information from Annapurna Agro Industries.", getPrice: "Get Price", call: "Call Now", share: "Share these details for a faster quote", cropAcreage: "Crop and acreage", tractor: "Tractor model and HP", required: "Required equipment", deliveryLocation: "Delivery location in", recommended: "Recommended machinery", popular: "Popular Products for", viewAll: "View all", askPrice: "Ask Price", guidance: "Local farming guidance", equipmentAround: "Equipment for Farms Around", guidanceText: "Our team can help compare capacity, compatibility, operating requirements and current availability before you decide.", delivery: "Delivery Guidance", deliveryText: "Confirm serviceability for your location.", support: "Product Support", supportText: "Choose a machine suited to your farm.", testimonials: "Testimonials", quoteTitle: "Need a Farm Equipment Quote in", quoteText: "Send your crop, acreage, tractor HP and equipment requirement. Our WhatsApp message includes your location for a relevant response.", enquire: "Enquire from",
  },
  te: {
    service: "వ్యవసాయ పరికరాల సేవ", title: "వ్యవసాయ పరికరాలు", state: "ఆంధ్రప్రదేశ్", hero: "అన్నపూర్ణ ఆగ్రో ఇండస్ట్రీస్ నుండి ఉత్పత్తి సూచనలు, ప్రస్తుత ధరలు, సబ్సిడీ మార్గదర్శనం మరియు డెలివరీ సమాచారం పొందండి.", getPrice: "ధర తెలుసుకోండి", call: "కాల్ చేయండి", share: "త్వరిత ధర కోసం ఈ వివరాలు పంపండి", cropAcreage: "పంట మరియు ఎకరాలు", tractor: "ట్రాక్టర్ మోడల్ మరియు HP", required: "అవసరమైన పరికరం", deliveryLocation: "డెలివరీ ప్రాంతం", recommended: "సిఫార్సు చేసిన యంత్రాలు", popular: "ప్రాంతానికి ఉపయోగకరమైన ఉత్పత్తులు", viewAll: "అన్నీ చూడండి", askPrice: "ధర అడగండి", guidance: "స్థానిక వ్యవసాయ మార్గదర్శనం", equipmentAround: "పొలాలకు సరైన పరికరాలు", guidanceText: "సామర్థ్యం, అనుకూలత, నిర్వహణ అవసరాలు మరియు లభ్యతను పోల్చడంలో మా బృందం సహాయం చేస్తుంది.", delivery: "డెలివరీ మార్గదర్శనం", deliveryText: "మీ ప్రాంతానికి డెలివరీ లభ్యతను నిర్ధారించండి.", support: "ఉత్పత్తి సహాయం", supportText: "మీ పొలానికి సరైన యంత్రాన్ని ఎంచుకోండి.", testimonials: "అభిప్రాయాలు", quoteTitle: "వ్యవసాయ పరికరాల ధర కావాలా?", quoteText: "మీ పంట, ఎకరాలు, ట్రాక్టర్ HP మరియు పరికర అవసరాన్ని పంపండి. మీ ప్రాంతం వాట్సాప్ సందేశంలో ముందుగానే ఉంటుంది.", enquire: "వాట్సాప్‌లో అడగండి",
  },
  hi: {
    service: "कृषि उपकरण सेवा", title: "कृषि उपकरण", state: "आंध्र प्रदेश", hero: "अन्नपूर्णा एग्रो इंडस्ट्रीज से उत्पाद सुझाव, वर्तमान कीमत, सब्सिडी मार्गदर्शन और डिलीवरी जानकारी प्राप्त करें।", getPrice: "कीमत जानें", call: "कॉल करें", share: "जल्दी कीमत पाने के लिए ये जानकारी दें", cropAcreage: "फसल और एकड़", tractor: "ट्रैक्टर मॉडल और HP", required: "आवश्यक उपकरण", deliveryLocation: "डिलीवरी स्थान", recommended: "सुझाई गई मशीनें", popular: "इस क्षेत्र के लोकप्रिय उत्पाद", viewAll: "सभी देखें", askPrice: "कीमत पूछें", guidance: "स्थानीय कृषि मार्गदर्शन", equipmentAround: "खेतों के लिए सही उपकरण", guidanceText: "हमारी टीम क्षमता, अनुकूलता, संचालन आवश्यकताओं और उपलब्धता की तुलना करने में सहायता करेगी।", delivery: "डिलीवरी मार्गदर्शन", deliveryText: "अपने स्थान के लिए डिलीवरी की पुष्टि करें।", support: "उत्पाद सहायता", supportText: "अपने खेत के लिए सही मशीन चुनें।", testimonials: "अनुभव", quoteTitle: "कृषि उपकरण की कीमत चाहिए?", quoteText: "अपनी फसल, एकड़, ट्रैक्टर HP और उपकरण की आवश्यकता भेजें। WhatsApp संदेश में आपका स्थान पहले से शामिल होगा।", enquire: "WhatsApp पर पूछें",
  },
  kn: {
    service: "ಕೃಷಿ ಉಪಕರಣ ಸೇವೆ", title: "ಕೃಷಿ ಉಪಕರಣಗಳು", state: "ಆಂಧ್ರ ಪ್ರದೇಶ", hero: "ಅನ್ನಪೂರ್ಣ ಆಗ್ರೋ ಇಂಡಸ್ಟ್ರೀಸ್‌ನಿಂದ ಉತ್ಪನ್ನ ಸಲಹೆ, ಪ್ರಸ್ತುತ ಬೆಲೆ, ಸಬ್ಸಿಡಿ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ವಿತರಣಾ ಮಾಹಿತಿ ಪಡೆಯಿರಿ.", getPrice: "ಬೆಲೆ ಪಡೆಯಿರಿ", call: "ಕರೆ ಮಾಡಿ", share: "ತ್ವರಿತ ಬೆಲೆಗೆ ಈ ವಿವರಗಳನ್ನು ನೀಡಿ", cropAcreage: "ಬೆಳೆ ಮತ್ತು ಎಕರೆ", tractor: "ಟ್ರಾಕ್ಟರ್ ಮಾದರಿ ಮತ್ತು HP", required: "ಬೇಕಾದ ಉಪಕರಣ", deliveryLocation: "ವಿತರಣಾ ಸ್ಥಳ", recommended: "ಶಿಫಾರಸು ಮಾಡಿದ ಯಂತ್ರಗಳು", popular: "ಈ ಪ್ರದೇಶದ ಜನಪ್ರಿಯ ಉತ್ಪನ್ನಗಳು", viewAll: "ಎಲ್ಲವನ್ನೂ ನೋಡಿ", askPrice: "ಬೆಲೆ ಕೇಳಿ", guidance: "ಸ್ಥಳೀಯ ಕೃಷಿ ಮಾರ್ಗದರ್ಶನ", equipmentAround: "ಹೊಲಗಳಿಗೆ ಸರಿಯಾದ ಉಪಕರಣಗಳು", guidanceText: "ಸಾಮರ್ಥ್ಯ, ಹೊಂದಾಣಿಕೆ, ಕಾರ್ಯಾಚರಣೆ ಅಗತ್ಯಗಳು ಮತ್ತು ಲಭ್ಯತೆಯನ್ನು ಹೋಲಿಸಲು ನಮ್ಮ ತಂಡ ಸಹಾಯ ಮಾಡುತ್ತದೆ.", delivery: "ವಿತರಣಾ ಮಾರ್ಗದರ್ಶನ", deliveryText: "ನಿಮ್ಮ ಸ್ಥಳಕ್ಕೆ ವಿತರಣೆಯನ್ನು ದೃಢೀಕರಿಸಿ.", support: "ಉತ್ಪನ್ನ ಸಹಾಯ", supportText: "ನಿಮ್ಮ ಹೊಲಕ್ಕೆ ಸರಿಯಾದ ಯಂತ್ರವನ್ನು ಆರಿಸಿ.", testimonials: "ಅಭಿಪ್ರಾಯಗಳು", quoteTitle: "ಕೃಷಿ ಉಪಕರಣದ ಬೆಲೆ ಬೇಕೇ?", quoteText: "ನಿಮ್ಮ ಬೆಳೆ, ಎಕರೆ, ಟ್ರಾಕ್ಟರ್ HP ಮತ್ತು ಉಪಕರಣದ ಅಗತ್ಯವನ್ನು ಕಳುಹಿಸಿ. WhatsApp ಸಂದೇಶದಲ್ಲಿ ನಿಮ್ಮ ಸ್ಥಳ ಸೇರಿರುತ್ತದೆ.", enquire: "WhatsAppನಲ್ಲಿ ಕೇಳಿ",
  },
};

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
  const { district, town } = useParams();
  const location = getLocationLanding(town?.replace(/-farm-equipment$/, ""), district);
  const { products } = useProducts();
  const { language, t } = useLanguage();
  if (!location) return <Navigate to="/service-areas" replace />;
  const copy = landingCopy[language];

  const recommended = location.equipmentPriorities
    .map((category) => products.find((product) => product.category === category))
    .filter((product): product is (typeof products)[number] => Boolean(product));
  const enquiry = (subject = "agricultural equipment") => `https://wa.me/919885291682?text=${encodeURIComponent(`Hello Annapurna Agro Industries, I need ${subject} price, availability and delivery information for my farm in ${location.name}, ${location.district}, Andhra Pradesh. Please guide me.`)}`;

  return <main className="location-landing bg-[#fbfaf6] text-[#193426]">
    <section className="relative overflow-hidden border-b border-[#dce4dc] bg-[#073d25] text-white">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url(${farmerPortraits})`, backgroundPosition: "center", backgroundSize: "cover" }} />
      <div className="absolute inset-0 bg-gradient-to-r from-[#073d25] via-[#073d25]/95 to-[#073d25]/65" />
      <div className="container relative z-10 grid max-w-6xl gap-8 py-12 md:grid-cols-[1.15fr_.85fr] md:items-center md:py-20">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold text-[#ffc72c]"><MapPin className="h-4 w-4" />{copy.service} {location.name}</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl">{copy.title} {location.name}, {copy.state}</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/80">{language === "en" ? `${location.summary} ` : ""}{copy.hero}</p>
          <div className="mt-7 grid grid-cols-2 gap-2 sm:flex sm:gap-3">
            <a href={enquiry()} target="_blank" rel="noreferrer" className="location-cta location-cta--green"><WhatsAppIcon className="h-5 w-5" /><span>{copy.getPrice}</span></a>
            <a href="tel:+919885291682" className="location-cta location-cta--yellow"><PhoneCall className="h-5 w-5" />{copy.call}</a>
          </div>
        </div>
        <aside className="hidden rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md md:block md:p-6">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#ffc72c]">{copy.share}</p>
          <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2 md:grid-cols-1">
            {[copy.cropAcreage, copy.tractor, copy.required, `${copy.deliveryLocation} ${location.name}`].map((item) => <span key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#68df97]" />{item}</span>)}
          </div>
        </aside>
      </div>
    </section>

    <section className="border-b border-border bg-white py-8 md:py-14">
      <div className="container max-w-6xl"><div className="flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#a87400]">{copy.recommended}</p><h2 className="mt-2 text-2xl font-black text-primary md:text-3xl">{copy.popular} {location.name}</h2></div><Link to="/shop" className="hidden items-center gap-2 text-sm font-bold text-primary sm:flex">{copy.viewAll} <ArrowRight className="h-4 w-4" /></Link></div>
        <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">{recommended.map((product, index) => { const productName = localizeProductName(product.name, language); const fallback = categoryFallbacks[product.category] || "/images/categories/sprayers.webp"; return <article key={product.id} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-[#fbfaf6]"><Link to={`/product/${product.slug || slugify(product.name)}`} className="aspect-[4/3] bg-white p-2"><img src={product.image || fallback} alt={`${productName} ${location.name}`} loading="lazy" decoding="async" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = fallback; }} className="h-full w-full object-contain" /></Link><div className="flex flex-1 flex-col p-3 md:p-4"><span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{t(`category.${product.category}`, product.category)}</span><h3 className="mt-1 line-clamp-2 text-xs font-bold leading-5 md:text-sm">{productName}</h3><a href={enquiry(product.name)} target="_blank" rel="noreferrer" className={`location-product-cta ${index % 2 === 0 ? "location-product-cta--green" : "location-product-cta--yellow"}`}><WhatsAppIcon className="h-4 w-4" />{copy.askPrice}</a></div></article>; })}</div>
      </div>
    </section>

    <section className="overflow-hidden bg-white py-9 text-white md:hidden">
      <div className="container max-w-6xl text-center"><h2 className="text-2xl font-black text-[#0b4b2d]">{copy.testimonials}</h2></div>
      <div className="location-testimonials mt-6" aria-label="Farmer testimonials" tabIndex={0}><div className="location-testimonials__track">{[...reviews, ...reviews].map((review, index) => <article key={`mobile-${review.name}-${index}`} className="location-testimonials__card"><div className="flex items-center gap-3"><FarmerPortrait index={index % 5} /><div><strong className="block text-sm">{review.name}</strong><span className="text-xs text-white/60">{review.place}, ఆంధ్రప్రదేశ్</span><div className="mt-1 flex text-[#ffc72c]" aria-label="5 out of 5 stars">{[0,1,2,3,4].map((star) => <Star key={star} className="h-3 w-3 fill-current" />)}</div></div></div><p className="mt-3 text-sm leading-6 text-white/78">“{review.text}”</p></article>)}</div></div>
    </section>

    <section className="container grid max-w-6xl gap-6 py-10 md:grid-cols-[1fr_.8fr] md:py-14">
      <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#a87400]">{copy.guidance}</p><h2 className="mt-2 text-2xl font-black text-primary md:text-3xl">{copy.equipmentAround} {location.name}</h2><p className="mt-4 leading-7 text-muted-foreground">{language === "en" ? `${location.farmNote} ` : ""}{copy.guidanceText}</p><div className="mt-5 flex flex-wrap gap-2">{location.crops.map((crop) => <span key={crop} className="rounded-full border border-primary/15 bg-white px-4 py-2 text-sm font-bold text-primary">{crop}</span>)}</div></div>
      <div className="grid grid-cols-2 gap-3 rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="rounded-xl bg-[#eef7f0] p-4"><Truck className="h-6 w-6 text-primary" /><strong className="mt-3 block text-sm">{copy.delivery}</strong><span className="mt-1 block text-xs leading-5 text-muted-foreground">{copy.deliveryText}</span></div><div className="rounded-xl bg-[#fff8df] p-4"><ShieldCheck className="h-6 w-6 text-[#a87400]" /><strong className="mt-3 block text-sm">{copy.support}</strong><span className="mt-1 block text-xs leading-5 text-muted-foreground">{copy.supportText}</span></div></div>
    </section>

    <section className="hidden overflow-hidden bg-[#ffc72c] py-9 text-white md:block md:py-12">
      <div className="container max-w-6xl text-center"><h2 className="text-2xl font-black text-[#0b4b2d] md:text-3xl">{copy.testimonials}</h2></div>
      <div className="location-testimonials mt-6" aria-label="Farmer testimonials" tabIndex={0}><div className="location-testimonials__track">{[...reviews, ...reviews].map((review, index) => <article key={`${review.name}-${index}`} className="location-testimonials__card"><div className="flex items-center gap-3"><FarmerPortrait index={index % 5} /><div><strong className="block text-sm">{review.name}</strong><span className="text-xs text-white/60">{review.place}, ఆంధ్రప్రదేశ్</span><div className="mt-1 flex text-[#ffc72c]" aria-label="5 out of 5 stars">{[0,1,2,3,4].map((star) => <Star key={star} className="h-3 w-3 fill-current" />)}</div></div></div><p className="mt-3 text-sm leading-6 text-white/78">“{review.text}”</p></article>)}</div></div>
    </section>

    <section className="container max-w-6xl py-10 md:py-14"><div className="rounded-3xl bg-[#fff3c4] px-5 py-8 text-center md:px-10 md:py-12"><h2 className="text-2xl font-black text-primary md:text-3xl">{copy.quoteTitle} {location.name}</h2><p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#536056]">{copy.quoteText}</p><a href={enquiry()} target="_blank" rel="noreferrer" className="location-cta location-cta--green mt-6"><WhatsAppIcon className="h-5 w-5" />{copy.enquire} {location.name}</a></div></section>
  </main>;
};

export default LocationLanding;
