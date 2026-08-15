import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sprout,
  Droplets,
  LayoutGrid,
  Disc,
  Box,
  Hammer,
  Scissors,
  Activity,
  Combine,
  PlusCircle,
  Flower,
  Settings,
  Tractor,
  Flame,
  ShieldCheck
} from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/ProductCard";
import HeroBanner from "@/components/HeroBanner";
import { useLanguage } from "@/context/LanguageContext";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Sprayer": Droplets,
  "Ploughs": LayoutGrid,
  "Cultivator": Sprout,
  "Wheels": Disc,
  "Baling Machines": Box,
  "Construction Materials": Hammer,
  "Chaff Cutter": Scissors,
  "Thresher": Activity,
  "Harvester Attachments": Combine,
  "Seed Drilling Equipment": PlusCircle,
  "Weeder": Flower,
  "Rotovators": Settings,
};

const featuredCategoryNames = [
  "Sprayer",
  "Rotovators",
  "Cultivator",
  "Ploughs",
  "Chaff Cutter",
  "Baling Machines",
  "Seed Drilling Equipment",
  "Construction Materials",
];

const categoryDisplayNames: Record<string, string> = {
  Sprayer: "Sprayers",
  Rotovators: "Rotavators",
  Cultivator: "Cultivators",
  Ploughs: "Ploughs",
  "Chaff Cutter": "Chaff Cutters",
  "Baling Machines": "Balers",
  "Seed Drilling Equipment": "Seed Drills",
  "Construction Materials": "Construction Equipment",
};

const categoryAssetImages: Record<string, string> = {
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

const CategoryImage = ({ categoryName, products }: { categoryName: string; products: any[] }) => {
  const categoryAsset = categoryAssetImages[categoryName];
  const catProducts = products.filter(p => p.category === categoryName && p.image);
  const [imgIndex, setImgIndex] = useState(0);
  const [isFailed, setIsFailed] = useState(catProducts.length === 0);

  const handleError = () => {
    if (imgIndex + 1 < catProducts.length) {
      setImgIndex(imgIndex + 1);
    } else {
      setIsFailed(true);
    }
  };

  if (categoryAsset) {
    return (
      <img
        src={categoryAsset}
        alt={`${categoryDisplayNames[categoryName] || categoryName} agricultural equipment category`}
        width="480"
        height="360"
        className="h-full w-full object-contain p-1 transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
        decoding="async"
      />
    );
  }

  if (isFailed) {
    const IconComponent = categoryIcons[categoryName] || Tractor;
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-primary/5 rounded-lg p-2 text-primary">
        <IconComponent className="h-8 w-8" />
      </div>
    );
  }

  return (
    <img
      src={catProducts[imgIndex].image}
      alt={`${categoryDisplayNames[categoryName] || categoryName} farm machinery`}
      width="480"
      height="360"
      className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
      onError={handleError}
      loading="lazy"
      decoding="async"
    />
  );
};

const Index = () => {
  const { products, categories } = useProducts();
  const { t } = useLanguage();
  const trendingProducts = products.filter((p) => p.badge || p.rating >= 4.5).slice(0, 4);
  const allProducts = products.slice(0, 8);
  const featuredCategories = [
    ...featuredCategoryNames
      .map((name) => categories.find((category) => category.name === name))
      .filter((category): category is { name: string; count: number } => Boolean(category)),
    ...categories.filter(
      (category) => category.name !== "All" && !featuredCategoryNames.includes(category.name)
    ),
  ];

  return (
    <main className="home-page">
      <HeroBanner />

      {/* Categories strip */}
      <section className="home-categories bg-card py-5 md:py-14">
        <div className="container">
          <div className="mb-4 text-center md:mb-9">
            <h2 className="text-2xl font-extrabold tracking-tight text-primary md:text-4xl">{t("home.categories")}</h2>
            <span className="mx-auto mt-2 block h-1 w-12 rounded-full bg-secondary md:mt-3 md:w-14" aria-hidden="true" />
            <p className="mt-2 text-xs text-muted-foreground md:mt-3 md:text-base">{t("home.categoriesText")}</p>
          </div>
          <div className="mx-auto grid max-w-6xl grid-cols-4 gap-1.5 sm:gap-4 md:grid-cols-4 md:gap-5">
            {featuredCategories.map((cat) => {
              const IconComponent = categoryIcons[cat.name] || Tractor;
              const isPopular = cat.name === "Rotovators" || cat.name === "Sprayer";

              return (
                <Link
                  key={cat.name}
                  to={`/shop?category=${encodeURIComponent(cat.name)}`}
                  className="theme-category-card group relative flex h-[168px] flex-col overflow-hidden rounded-2xl border border-border/80 bg-background p-3 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 sm:h-[205px] sm:p-4 md:h-[230px]"
                >
                  <div className="theme-category-card__icon absolute left-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md sm:left-4 sm:top-4 sm:h-10 sm:w-10">
                    <IconComponent className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  {isPopular && (
                    <span className="theme-category-card__popular absolute right-3 top-3 z-10 rounded-full bg-secondary px-2 py-1 text-[9px] font-extrabold uppercase tracking-wide text-secondary-foreground shadow-sm sm:right-4 sm:top-4 sm:px-2.5 sm:text-[10px]">
                      Popular
                    </span>
                  )}
                  <div className="theme-category-card__media flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-muted/30 pt-6">
                    <CategoryImage categoryName={cat.name} products={products} />
                  </div>
                  <div className="theme-category-card__content mt-2 flex items-end justify-between gap-2 sm:mt-3">
                    <div className="min-w-0">
                      <h3 className="line-clamp-2 text-sm font-extrabold leading-tight text-primary transition-colors group-hover:text-foreground sm:text-base md:text-lg">
                        {t(`category.${cat.name}`, categoryDisplayNames[cat.name] || cat.name)}
                      </h3>
                      <span className="theme-category-card__count mt-1 block text-[10px] font-medium text-muted-foreground sm:text-xs">
                        {cat.count} {cat.count === 1 ? "Product" : "Products"}
                      </span>
                    </div>
                    <span className="theme-category-card__arrow flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:h-9 sm:w-9">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          <Link
            to="/shop"
            className="home-categories__view-all mx-auto mt-5 hidden max-w-6xl items-center justify-center gap-3 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 md:mt-6 md:flex md:text-base"
          >
            <LayoutGrid className="h-5 w-5" />
            View all categories
            <ArrowRight className="ml-auto h-5 w-5 rounded-full bg-secondary p-1 text-secondary-foreground md:h-7 md:w-7" />
          </Link>
        </div>
      </section>

      {/* Trending */}
      <section className="home-products home-products--trending relative overflow-hidden bg-gradient-to-b from-background via-primary/[0.035] to-background py-10 md:py-14">
        <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
        <div className="container relative">
          <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
            <div className="min-w-0">
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                <Flame className="h-3.5 w-3.5 fill-secondary text-secondary" />
                {t("home.favourites")}
              </div>
              <h2 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl md:text-4xl">{t("home.trending")}</h2>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">{t("home.trendingText")}</p>
            </div>
            <Link to="/shop" className="hidden shrink-0 items-center gap-2 rounded-full border border-primary/20 bg-card px-5 py-2.5 text-sm font-bold text-primary shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-md sm:flex">
              {t("home.viewAll")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {trendingProducts.map((product, i) => (
              <div key={product.id} className="min-w-0">
                <ProductCard product={product} index={i} />
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-primary/10 bg-card/80 p-3 shadow-sm backdrop-blur sm:mt-6 md:px-5">
            <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-foreground sm:text-sm">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"><ShieldCheck className="h-4 w-4" /></span>
              <span className="truncate sm:whitespace-normal">{t("home.quality")}</span>
            </div>
            <Link to="/shop" className="flex shrink-0 items-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-primary-foreground sm:hidden">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* About banner */}
      <section className="home-about bg-gradient-to-b from-card to-primary/[0.04] py-8 md:py-12">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-primary px-5 py-7 text-primary-foreground shadow-xl shadow-primary/15 md:p-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full border-[26px] border-secondary/15" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-secondary/10 blur-2xl" />
            <div className="relative max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-secondary/35 bg-secondary/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-secondary md:hidden">
                <ShieldCheck className="h-3.5 w-3.5" /> {t("footer.certified")}
              </div>
              <h2 className="mb-3 text-2xl font-black leading-tight md:mb-4 md:text-3xl">{t("home.aboutTitle")}</h2>
              <p className="mb-2 text-sm leading-6 text-primary-foreground/80 md:text-base md:leading-relaxed">
                {t("home.aboutText")}
              </p>
              <p className="mb-5 text-sm leading-6 text-primary-foreground/80 md:mb-6 md:text-base md:leading-relaxed">
                {t("home.aboutText2")}
              </p>
              <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
                {[
                  { num: "40+", label: t("home.productsStat") },
                  { num: "1000+", label: t("home.farmersStat") },
                  { num: "14+", label: t("home.categoriesStat") },
                  { num: "1", label: t("home.warrantyStat") },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-white/10 bg-white/[0.07] px-2 py-3 text-center backdrop-blur-sm md:border-0 md:bg-transparent md:p-0">
                    <p className="text-xl font-black text-secondary md:text-2xl">{stat.num}</p>
                    <p className="mt-0.5 text-[10px] font-semibold text-primary-foreground/70 md:text-xs">{stat.label}</p>
                  </div>
                ))}
              </div>
              <Link to="/about" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-secondary px-5 text-sm font-black text-secondary-foreground shadow-md transition active:scale-[.98] md:hidden">
                {t("nav.about")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* All Products */}
      <section className="home-products home-products--all py-10">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">{t("home.allProducts")}</h2>
            <Link to="/shop" className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              {t("home.seeAll")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {allProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="home-features py-10 bg-card">
        <div className="container">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">{t("home.why")}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: t("home.efficient"),
                desc: t("home.efficientText"),
              },
              {
                title: t("home.secure"),
                desc: t("home.secureText"),
              },
              {
                title: t("home.support"),
                desc: t("home.supportText"),
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="p-6 bg-background rounded-xl border border-border text-center transition-transform hover:-translate-y-1"
              >
                <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
