import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Award, Headphones, Shield, Truck, Landmark, Search } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useSiteTheme } from "@/context/SiteThemeContext";
import { useLanguage } from "@/context/LanguageContext";

const trustBadges = [
  { icon: Shield, title: "Government Subsidy", detail: "Approved assistance available" },
  { icon: Truck, title: "Door Step Service", detail: "Reliable support at your farm" },
  { icon: Award, title: "1 Year Warranty", detail: "Assured quality and peace of mind" },
  { icon: Headphones, title: "Expert Guidance", detail: "Help choosing the right machine" },
];

const themeContent = {
  editorial: {
    eyebrow: "Welcome to Annapurna Agro Industries",
    titleLead: "Innovating Agriculture",
    titleRest: "for a Better Tomorrow",
    description: "Discover a wide range of premium farming and agriculture equipment built for performance, durability and higher productivity.",
    image: "/images/themes/annapurna-agro-editorial-harvest-tractor-hero.webp",
    primary: "Shop Equipment",
  },
  showroom: {
    eyebrow: "High-performance agricultural machinery",
    titleLead: "Built for",
    titleRest: "Every Field",
    description: "Powerful equipment designed for Indian farms, backed by expert service and dependable after-sales support.",
    image: "/images/themes/annapurna-agro-premium-farm-equipment-showroom.webp",
    primary: "Explore Equipment",
  },
  marketplace: {
    eyebrow: "Trusted equipment. Expert guidance.",
    titleLead: "The Right Equipment",
    titleRest: "for Every Farm",
    description: "Find practical, reliable machinery with personal guidance from people who understand the needs of farmers.",
    image: "/images/themes/annapurna-agro-farm-machinery-marketplace.webp",
    primary: "Find Your Equipment",
  },
};

const HeroBanner = () => {
  const { theme } = useSiteTheme();
  const { language, t } = useLanguage();
  const content = themeContent[theme];
  const localizedContent = language === "en" ? content : {
    ...content,
    eyebrow: t("hero.eyebrow"),
    titleLead: t("hero.lead"),
    titleRest: t("hero.rest"),
    description: t("hero.description"),
    primary: t("hero.shop"),
  };

  return (
    <section className="home-hero" data-theme-hero={theme}>
      <div className="home-hero__media">
        <img
          src={localizedContent.image}
          alt="Annapurna Agro tractor and agricultural equipment working in an Indian farm"
          width="1920"
          height="1080"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="home-hero__overlay" />
      </div>
      <div className="container home-hero__inner">
        <motion.div
          key={theme}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="home-hero__copy"
        >
          <p className="home-hero__eyebrow">{localizedContent.eyebrow}</p>
          <h1><strong>{localizedContent.titleLead}</strong><span>{localizedContent.titleRest}</span></h1>
          <p className="home-hero__description">{localizedContent.description}</p>
          {theme === "editorial" && (
            <div className="home-hero__proof">
              <span><Landmark className="h-6 w-6" /> Government<br />Subsidy Available</span>
              <span><Truck className="h-6 w-6" /> Door Step<br />Service</span>
              <span><Shield className="h-6 w-6" /> 1 Year<br />Warranty</span>
            </div>
          )}
          {theme === "marketplace" && (
            <form className="home-hero__finder" action="/shop">
              <Search className="h-5 w-5" />
              <input name="search" placeholder="Find Your Equipment" aria-label="Find your equipment" />
              <button type="submit">Shop Now</button>
            </form>
          )}
          <div className="home-hero__actions">
            <Link to="/shop" className="home-hero__primary">
              {localizedContent.primary}<ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/919885291682?text=Hi!%20I%20need%20help%20choosing%20agricultural%20equipment."
              target="_blank"
              rel="noopener noreferrer"
              className="home-hero__secondary"
            >
              <WhatsAppIcon className="h-4 w-4" /> {t("hero.expert")}
            </a>
          </div>
        </motion.div>
        <div className="home-hero__dots" aria-hidden="true"><span /><span /><span /></div>
      </div>

      {theme === "showroom" && (
        <form className="home-showroom-search" action="/shop">
          <strong><Search className="h-7 w-7" /> Search by product or category</strong>
          <select name="category" aria-label="Select category"><option value="">Select Category</option><option>Sprayer</option><option>Rotovators</option><option>Ploughs</option></select>
          <select name="type" aria-label="Select equipment type"><option value="">Select Equipment Type</option><option>Tractor Mounted</option><option>Self Propelled</option></select>
          <button type="submit">Search Equipment</button>
        </form>
      )}

      <div className="home-trust">
        <div className="container home-trust__grid">
          {trustBadges.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="home-trust__item">
              <Icon className="h-5 w-5" />
              <div>
                <p>{title}</p>
                <span>{detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
