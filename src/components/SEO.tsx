import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { slugify } from "@/lib/utils";
import { useProducts } from "@/hooks/useProducts";
import { localizeProductName } from "@/lib/productLocalization";
import { products as staticProducts } from "@/data/products";

const SITE_URL = "https://annapurnaagroindustries.com";
const DEFAULT_IMAGE = `${SITE_URL}/favicon.png`;
const LANGUAGE_LOCALES = { en: "en_IN", te: "te_IN", hi: "hi_IN", kn: "kn_IN" } as const;

const concise = (value: string, limit: number) => {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= limit) return normalized;
  return `${normalized.slice(0, limit - 1).replace(/\s+\S*$/, "")}…`;
};

const pageMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Agricultural Equipment Manufacturer in India | Annapurna Agro Industries",
    description: "Buy tractor-mounted sprayers, rotavators, ploughs, cultivators, balers and dependable farm machinery from Annapurna Agro Industries, serving farmers across India.",
  },
  "/shop": {
    title: "Farm Machinery & Agricultural Equipment in India | Annapurna Agro",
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
  const { products } = useProducts();

  useEffect(() => {
    const productSlug = pathname.startsWith("/product/") ? decodeURIComponent(pathname.split("/").pop() || "") : "";
    const matchesProductSlug = (item: (typeof products)[number]) =>
      item.id === productSlug || item.slug === productSlug || slugify(item.name) === productSlug;
    const product = productSlug
      ? products.find(matchesProductSlug) || staticProducts.find(matchesProductSlug)
      : undefined;
    const base = pageMeta[pathname] || pageMeta["/"];
    const localizedProductName = product ? localizeProductName(product.name, language) : "";
    const title = product
      ? concise(`${localizedProductName} Price & Specifications | Annapurna Agro`, 65)
      : base.title;
    const description = product
      ? concise(`Buy ${localizedProductName} in India. ${product.description} Check price, specifications, availability, subsidy guidance and doorstep delivery.`, 160)
      : base.description;
    const canonicalPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
    const canonical = `${SITE_URL}${canonicalPath}`;
    const image = product?.image || DEFAULT_IMAGE;
    const imageAlt = product ? `${localizedProductName} ${product.category} agricultural equipment in India` : "Annapurna Agro Industries official logo";

    document.title = title;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", canonical);
    setMeta('meta[property="og:type"]', "property", "og:type", product ? "product" : "website");
    setMeta('meta[property="og:image"]', "property", "og:image", image);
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
      setMeta('meta[name="keywords"]', "name", "keywords", `${localizedProductName}, ${product.category} price in India, agricultural equipment, farm machinery, Annapurna Agro Industries`);
      if (product.price) {
        setMeta('meta[property="product:price:amount"]', "property", "product:price:amount", String(product.price));
        setMeta('meta[property="product:price:currency"]', "property", "product:price:currency", "INR");
      }
      setMeta('meta[property="product:availability"]', "property", "product:availability", product.inStock ? "in stock" : "out of stock");
    } else {
      removeMeta('meta[name="keywords"]');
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
    const productImages = product ? [...new Set([product.image, product.image2, ...(product.images || [])].filter(Boolean))] : [];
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
        offers: product.price ? {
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
  }, [pathname, language, products]);

  return null;
};

export default SEO;
