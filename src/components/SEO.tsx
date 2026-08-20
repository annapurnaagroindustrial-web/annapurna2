import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { slugify } from "@/lib/utils";
import { useProducts } from "@/hooks/useProducts";
import { localizeProductName } from "@/lib/productLocalization";
import { products as staticProducts } from "@/data/products";
import { getEquipmentLanding } from "@/data/equipmentLanding";
import { allServiceAreas } from "@/data/serviceAreas";
import { getLocationLanding } from "@/data/westGodavariLocations";
import { useSiteTheme } from "@/context/SiteThemeContext";

const SITE_URL = "https://www.annapurnaagroindustries.com";
const DEFAULT_IMAGE = `${SITE_URL}/images/themes/annapurna-agro-editorial-harvest-tractor-hero.webp`;
const LANGUAGE_LOCALES = { en: "en_IN", te: "te_IN", hi: "hi_IN", kn: "kn_IN" } as const;
const CATEGORY_IMAGES: Record<string, string> = {
  Sprayer: "/images/categories/sprayers.webp",
  Rotovators: "/images/categories/rotavators.webp",
  Ploughs: "/images/categories/ploughs.webp",
  "Chaff Cutter": "/images/categories/chaff-cutters.webp",
  "Baling Machines": "/images/categories/balers.webp",
  "Seed Drilling Equipment": "/images/categories/seed-drills.webp",
  "Construction Materials": "/images/categories/construction-equipment.webp",
  "Harvester Attachments": "/images/categories/harvester-attachments.webp",
  Thresher: "/images/categories/thresher.webp",
  Weeder: "/images/categories/weeder.webp",
  Wheels: "/images/categories/wheels.webp",
};

const concise = (value: string, limit: number) => {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= limit) return normalized;
  return `${normalized.slice(0, limit - 1).replace(/\s+\S*$/, "")}…`;
};

const pageMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Agricultural Equipment in Kalwakurthy | Annapurna Agro",
    description: "Kalwakurthy agricultural equipment manufacturer supplying sprayers, rotavators, ploughs and balers to farmers across Telangana and Andhra Pradesh.",
  },
  "/shop": {
    title: "Farm Machinery & Agricultural Equipment | Annapurna Agro",
    description: "Explore field-ready sprayers, rotavators, ploughs, seed drills, balers, cultivators and farm equipment with expert guidance and doorstep service across India.",
  },
  "/about": {
    title: "About Annapurna Agro Industries | Indian Farm Equipment Manufacturer",
    description: "Learn about Annapurna Agro Industries, an Indian manufacturer of dependable tractor-mounted sprayers and agricultural machinery built for productive farming.",
  },
  "/contact": {
    title: "Contact Annapurna Agro Industries | Farm Machinery Enquiries",
    description: "Contact Annapurna Agro Industries for agricultural equipment prices, product guidance, government subsidy information and farm machinery support across India.",
  },
  "/blog": {
    title: "Agricultural Machinery Guides & Farming Tips | Annapurna Agro Blog",
    description: "Read practical farming tips, agricultural machinery buying guides, equipment maintenance advice and productivity insights for Indian farmers.",
  },
  "/telangana": {
    title: "Agricultural Machinery in Telangana | Annapurna Agro",
    description: "Explore sprayers, rotavators, ploughs, cultivators and farm machinery in Telangana with product guidance, subsidy information and delivery support.",
  },
  "/andhra-pradesh": {
    title: "Agricultural Machinery in Andhra Pradesh | Annapurna Agro",
    description: "Explore sprayers, rotavators, ploughs, cultivators and farm machinery in Andhra Pradesh with product guidance, subsidy information and delivery support.",
  },
  "/agricultural-equipment-offer": {
    title: "Agricultural Equipment Price & Offers | Annapurna Agro",
    description: "Get agricultural equipment prices, availability, subsidy guidance and delivery support for sprayers, rotavators, ploughs, cultivators and balers.",
  },
  "/andhra-pradesh/west-godavari-farm-equipment": {
    title: "Agricultural Equipment in West Godavari | Annapurna Agro",
    description: "Find sprayers, pumps, power weeders and irrigation equipment for paddy, cocoa, oil palm and coconut farms across Bhimavaram, Tadepalligudem, Tanuku, Palakollu and Narasapuram.",
  },
  "/service-areas": {
    title: "Farm Equipment Service Areas | AP & Telangana",
    description: "Agricultural equipment pricing, subsidy guidance and delivery support across major towns in Andhra Pradesh and Telangana. Find your nearest Annapurna Agro service area.",
  },
};

const pageKeywords: Record<string, string> = {
  "/": "agricultural equipment Kalwakurthy, farm machinery Kalwakurthy, agricultural equipment manufacturer Telangana, tractor mounted sprayer Telangana, farm equipment supplier Andhra Pradesh, rotavator dealer Telangana, agricultural machinery near Kalwakurthy, sprayers ploughs cultivators balers, Annapurna Agro Industries",
  "/shop": "agricultural machinery, farm equipment, tractor mounted sprayers, rotavators, ploughs, cultivators, balers, seed drills, farm machinery India",
  "/service-areas": "farm equipment service areas, agricultural machinery Telangana, agricultural equipment Andhra Pradesh, farm machinery delivery support",
};

const teluguLocationMeta: Record<string, { title: string; description: string }> = {
  "/telangana": {
    title: "తెలంగాణలో వ్యవసాయ యంత్రాలు | అన్నపూర్ణ అగ్రో",
    description: "తెలంగాణ రైతుల కోసం స్ప్రేయర్లు, రోటావేటర్లు, నాగళ్లు, కల్టివేటర్లు మరియు వ్యవసాయ పరికరాలు. సబ్సిడీ సమాచారం మరియు డెలివరీ సహాయం పొందండి.",
  },
  "/andhra-pradesh": {
    title: "ఆంధ్రప్రదేశ్‌లో వ్యవసాయ యంత్రాలు | అన్నపూర్ణ అగ్రో",
    description: "ఆంధ్రప్రదేశ్ రైతుల కోసం స్ప్రేయర్లు, రోటావేటర్లు, నాగళ్లు, కల్టివేటర్లు మరియు వ్యవసాయ పరికరాలు. సబ్సిడీ సమాచారం మరియు డెలివరీ సహాయం పొందండి.",
  },
};

const setMeta = (selector: string, attribute: "name" | "property", key: string, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
};

const removeMeta = (selector: string) => document.head.querySelector(selector)?.remove();

const SEO = () => {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const { showProductPrices } = useSiteTheme();
  const { products } = useProducts();

  useEffect(() => {
    const productSlug = pathname.startsWith("/product/") ? decodeURIComponent(pathname.split("/").pop() || "") : "";
    const matchesProductSlug = (item: (typeof products)[number]) =>
      item.id === productSlug || item.slug === productSlug || slugify(item.name) === productSlug;
    const product = productSlug
      ? products.find(matchesProductSlug) || staticProducts.find(matchesProductSlug)
      : undefined;
    const equipmentSlug = pathname.startsWith("/farm-equipment/") ? decodeURIComponent(pathname.split("/").pop() || "") : "";
    const equipmentLanding = getEquipmentLanding(equipmentSlug);
    const base = equipmentLanding
      ? { title: equipmentLanding.title, description: equipmentLanding.description }
      : language === "te" && teluguLocationMeta[pathname]
      ? teluguLocationMeta[pathname]
      : pageMeta[pathname] || pageMeta["/"];
    const serviceState = pathname === "/telangana" ? "Telangana" : pathname === "/andhra-pradesh" ? "Andhra Pradesh" : null;
    const isWestGodavari = pathname === "/andhra-pradesh/west-godavari-farm-equipment";
    const isServiceAreas = pathname === "/service-areas";
    const locationMatch = pathname.match(/^\/(?:andhra-pradesh|telangana)\/([^/]+)\/([^/]+)-farm-equipment$/);
    const townLanding = getLocationLanding(locationMatch?.[2], locationMatch?.[1]);
    const townDistrictQualifier = townLanding
      ? townLanding.district.toLowerCase() === townLanding.name.toLowerCase() ? (townLanding.state || "Andhra Pradesh") : townLanding.district
      : "";
    const localizedProductName = product ? localizeProductName(product.name, language) : "";
    const title = product
      ? concise(`${localizedProductName} | Annapurna Agro`, 60)
      : townLanding ? concise(`Farm Equipment in ${townLanding.name}, ${townDistrictQualifier} | Annapurna Agro`, 60)
      : base.title;
    const description = product
      ? concise(`Buy ${localizedProductName} in India. View features, specifications, availability, delivery and subsidy guidance from Annapurna Agro Industries.`, 155)
      : townLanding ? concise(`Find sprayers, rotavators, power weeders and farm machinery in ${townLanding.name}, ${townDistrictQualifier}. Get price, delivery and product guidance.`, 155)
      : base.description;
    const canonicalPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
    const canonical = `${SITE_URL}${canonicalPath}`;
    const publicProductImage = product?.image && /^https:\/\//i.test(product.image) ? product.image : null;
    const image = product
      ? publicProductImage || `${SITE_URL}${CATEGORY_IMAGES[product.category] || "/favicon.png"}`
      : equipmentLanding ? `${SITE_URL}${equipmentLanding.image}` : DEFAULT_IMAGE;
    const imageAlt = product ? `${localizedProductName} ${product.category} agricultural equipment in India` : "Annapurna Agro Industries official logo";

    document.title = title;
    document.documentElement.lang = `${language}-IN`;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[name="keywords"]', "name", "keywords", townLanding ? `agricultural equipment ${townLanding.name}, farm machinery ${townLanding.name}, farm equipment dealer near me, sprayer price ${townLanding.district}, rotavator price ${townLanding.name}, power weeder ${(townLanding.state || "Andhra Pradesh")}, farm equipment delivery ${townLanding.name}` : pageKeywords[pathname] || pageKeywords["/"]);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", canonical);
    setMeta('meta[property="og:type"]', "property", "og:type", product ? "product" : "website");
    setMeta('meta[property="og:image"]', "property", "og:image", image);
    setMeta('meta[property="og:image:secure_url"]', "property", "og:image:secure_url", image);
    setMeta('meta[property="og:image:type"]', "property", "og:image:type", image.endsWith(".webp") ? "image/webp" : "image/png");
    removeMeta('meta[property="og:image:width"]');
    removeMeta('meta[property="og:image:height"]');
    setMeta('meta[property="og:image:alt"]', "property", "og:image:alt", imageAlt);
    setMeta('meta[property="og:site_name"]', "property", "og:site_name", "Annapurna Agro Industries");
    setMeta('meta[property="og:locale"]', "property", "og:locale", LANGUAGE_LOCALES[language]);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", image);
    setMeta('meta[name="twitter:image:alt"]', "name", "twitter:image:alt", imageAlt);
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMeta('meta[name="robots"]', "name", "robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
    if (product) {
      if (showProductPrices && product.price) {
        setMeta('meta[property="product:price:amount"]', "property", "product:price:amount", String(product.price));
        setMeta('meta[property="product:price:currency"]', "property", "product:price:currency", "INR");
      } else {
        removeMeta('meta[property="product:price:amount"]');
        removeMeta('meta[property="product:price:currency"]');
      }
      setMeta('meta[property="product:availability"]', "property", "product:availability", product.inStock ? "in stock" : "out of stock");
    } else {
      removeMeta('meta[property="product:price:amount"]');
      removeMeta('meta[property="product:price:currency"]');
      removeMeta('meta[property="product:availability"]');
    }

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;

    (["en", "te", "hi", "kn"] as const).forEach((code) => {
      const hreflang = `${code}-IN`;
      let alternate = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${hreflang}"]`);
      if (!alternate) {
        alternate = document.createElement("link");
        alternate.rel = "alternate";
        alternate.hreflang = hreflang;
        document.head.appendChild(alternate);
      }
      alternate.href = `${canonical}?lang=${code}`;
    });
    const defaultAlternate = document.head.querySelector<HTMLLinkElement>('link[rel="alternate"][hreflang="x-default"]');
    if (defaultAlternate) defaultAlternate.href = canonical;

    const existingSchema = document.getElementById("page-structured-data");
    existingSchema?.remove();
    const schema = document.createElement("script");
    schema.id = "page-structured-data";
    schema.type = "application/ld+json";
    const productImages = product ? [image] : [];
    schema.textContent = JSON.stringify(product ? {
      "@context": "https://schema.org",
      "@graph": [{
        "@type": "Product",
        "@id": `${canonical}#product`,
        name: localizedProductName,
        url: canonical,
        image: productImages,
        description,
        sku: product.id,
        mpn: product.id,
        category: product.category,
        inLanguage: `${language}-IN`,
        brand: { "@type": "Brand", name: "Annapurna Agro Industries" },
        manufacturer: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Annapurna Agro Industries" },
        additionalProperty: (product.features || []).filter(Boolean).map((feature) => ({ "@type": "PropertyValue", name: "Feature", value: feature })),
        aggregateRating: product.reviews > 0 ? {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.reviews,
          bestRating: 5,
          worstRating: 1,
        } : undefined,
        review: (product.testimonials || []).filter((item) => item.message && item.name).slice(0, 5).map((item) => ({
          "@type": "Review",
          author: { "@type": "Person", name: item.name },
          reviewBody: item.message,
          reviewRating: { "@type": "Rating", ratingValue: item.rating, bestRating: 5, worstRating: 1 },
        })),
        offers: showProductPrices && product.price ? {
          "@type": "Offer",
          url: canonical,
          priceCurrency: "INR",
          price: product.price,
          availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
          itemCondition: "https://schema.org/NewCondition",
          seller: { "@type": "Organization", name: "Annapurna Agro Industries" },
        } : undefined,
      }, {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/shop` },
          { "@type": "ListItem", position: 3, name: localizedProductName, item: canonical },
        ],
      }],
    } : townLanding ? {
      "@context": "https://schema.org",
      "@graph": [{
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: `Agricultural equipment sales and delivery support in ${townLanding.name}`,
        description,
        url: canonical,
        serviceType: ["Agricultural sprayers", "Rotavators", "Power weeders", "Farm machinery"],
        areaServed: { "@type": "City", name: townLanding.name, containedInPlace: { "@type": "AdministrativeArea", name: `${townLanding.district}, ${townLanding.state || "Andhra Pradesh"}` } },
        provider: { "@type": "LocalBusiness", "@id": `${SITE_URL}/#organization`, name: "Annapurna Agro Industries", telephone: "+91-9885291682" },
      }, {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: townLanding.state || "Andhra Pradesh", item: `${SITE_URL}/${townLanding.stateSlug || "andhra-pradesh"}` },
          { "@type": "ListItem", position: 3, name: townLanding.name, item: canonical },
        ],
      }],
    } : equipmentLanding ? {
      "@context": "https://schema.org",
      "@graph": [{
        "@type": "CollectionPage",
        "@id": `${canonical}#collection`,
        name: equipmentLanding.heading,
        description,
        url: canonical,
        image,
        inLanguage: `${language}-IN`,
        isPartOf: { "@type": "WebSite", name: "Annapurna Agro Industries", url: SITE_URL },
      }, {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Farm Equipment", item: `${SITE_URL}/shop` },
          { "@type": "ListItem", position: 3, name: equipmentLanding.heading, item: canonical },
        ],
      }],
    } : isServiceAreas ? {
      "@context": "https://schema.org",
      "@graph": [{
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: "Agricultural equipment sales and delivery support in Andhra Pradesh and Telangana",
        description,
        url: canonical,
        serviceType: ["Agricultural machinery", "Farm equipment", "Product guidance", "Delivery support"],
        areaServed: allServiceAreas.map(({ name, state }) => ({ "@type": "City", name, containedInPlace: { "@type": "State", name: state } })),
        provider: { "@type": "LocalBusiness", "@id": `${SITE_URL}/#organization`, name: "Annapurna Agro Industries", telephone: "+91-9885291682" },
      }, {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: canonical },
        ],
      }],
    } : isWestGodavari ? {
      "@context": "https://schema.org",
      "@graph": [{
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: "Agricultural equipment sales and support in West Godavari",
        description,
        url: canonical,
        serviceType: ["Agricultural sprayers", "Agricultural pumps", "Power weeders", "Irrigation equipment"],
        areaServed: ["Bhimavaram", "Tadepalligudem", "Tanuku", "Palakollu", "Narasapuram"].map((name) => ({ "@type": "City", name, containedInPlace: { "@type": "AdministrativeArea", name: "West Godavari, Andhra Pradesh" } })),
        provider: { "@type": "LocalBusiness", "@id": `${SITE_URL}/#organization`, name: "Annapurna Agro Industries", telephone: "+91-9885291682" },
      }, {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Andhra Pradesh", item: `${SITE_URL}/andhra-pradesh` },
          { "@type": "ListItem", position: 3, name: "West Godavari Farm Equipment", item: canonical },
        ],
      }],
    } : serviceState ? {
      "@context": "https://schema.org",
      "@graph": [{
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: `Agricultural machinery sales and support in ${serviceState}`,
        description,
        url: canonical,
        areaServed: { "@type": "State", name: serviceState, containedInPlace: { "@type": "Country", name: "India" } },
        provider: { "@type": "LocalBusiness", "@id": `${SITE_URL}/#organization`, name: "Annapurna Agro Industries", telephone: "+91-9885291682" },
        serviceType: ["Agricultural equipment", "Farm machinery", "Product guidance", "Delivery support"],
      }, {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: serviceState, item: canonical },
        ],
      }],
    } : {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      url: canonical,
      description,
      inLanguage: `${language}-IN`,
      primaryImageOfPage: DEFAULT_IMAGE,
      isPartOf: { "@type": "WebSite", name: "Annapurna Agro Industries", url: SITE_URL },
    });
    document.head.appendChild(schema);

    return () => schema.remove();
  }, [pathname, language, products, showProductPrices]);

  return null;
};

export default SEO;
