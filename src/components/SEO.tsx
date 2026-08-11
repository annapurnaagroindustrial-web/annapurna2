import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { slugify } from "@/lib/utils";
import { useProducts } from "@/hooks/useProducts";
import { localizeProductName } from "@/lib/productLocalization";

const SITE_URL = "https://annapurnaagroindustries.com";
const DEFAULT_IMAGE = `${SITE_URL}/favicon.png`;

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

const SEO = () => {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const { products } = useProducts();

  useEffect(() => {
    const productSlug = pathname.startsWith("/product/") ? decodeURIComponent(pathname.split("/").pop() || "") : "";
    const product = productSlug
      ? products.find((item) => item.id === productSlug || item.slug === productSlug || slugify(item.name) === productSlug)
      : undefined;
    const base = pageMeta[pathname] || pageMeta["/"];
    const localizedProductName = product ? localizeProductName(product.name, language) : "";
    const title = product
      ? `${localizedProductName} Price & Details | Annapurna Agro Industries`
      : base.title;
    const description = product
      ? `${localizedProductName}: ${product.description} Get price, specifications and expert assistance from Annapurna Agro Industries.`
      : base.description;
    const canonicalPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
    const canonical = `${SITE_URL}${canonicalPath}`;
    const image = product?.image || DEFAULT_IMAGE;

    document.title = title;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", canonical);
    setMeta('meta[property="og:type"]', "property", "og:type", product ? "product" : "website");
    setMeta('meta[property="og:image"]', "property", "og:image", image);
    setMeta('meta[property="og:image:alt"]', "property", "og:image:alt", product ? `${localizedProductName} agricultural equipment` : "Annapurna Agro Industries official logo");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", image);
    setMeta('meta[name="twitter:image:alt"]', "name", "twitter:image:alt", product ? `${localizedProductName} agricultural equipment` : "Annapurna Agro Industries official logo");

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
    schema.textContent = JSON.stringify(product ? {
      "@context": "https://schema.org",
      "@type": "Product",
      name: localizedProductName,
      image: [product.image, product.image2, ...(product.images || [])].filter(Boolean),
      description: product.description,
      sku: product.id,
      category: product.category,
      brand: { "@type": "Brand", name: "Annapurna Agro Industries" },
      aggregateRating: product.reviews > 0 ? {
        "@type": "AggregateRating",
        ratingValue: product.rating,
        reviewCount: product.reviews,
      } : undefined,
      offers: product.price ? {
        "@type": "Offer",
        url: canonical,
        priceCurrency: "INR",
        price: product.price,
        availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      } : undefined,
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
