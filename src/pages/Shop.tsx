import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Search, Leaf, ShieldCheck, Truck, X, PackageSearch } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/ProductCard";
import { useLanguage } from "@/context/LanguageContext";

const sortOptions = [
  { label: "Default", value: "default" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Rating", value: "rating" },
  { label: "Name A-Z", value: "name" },
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, categories } = useProducts();
  const { t } = useLanguage();
  const categoryParam = searchParams.get("category") || "All";
  const searchParam = searchParams.get("search") || "";
  const [sort, setSort] = useState("default");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (categoryParam !== "All") {
      result = result.filter((p) => p.category === categoryParam);
    }

    if (searchParam) {
      const query = searchParam.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
        break;
      case "price-desc":
        result.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [categoryParam, searchParam, sort]);

  const selectCategory = (cat: string) => {
    const params = new URLSearchParams(searchParams);
    if (cat === "All") params.delete("category");
    else params.set("category", cat);
    setSearchParams(params);
    setShowFilters(false);
  };

  const updateSearch = (value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value.trim()) params.set("search", value);
    else params.delete("search");
    setSearchParams(params, { replace: true });
  };

  return (
    <main className="premium-shop-page min-h-screen">
      {/* Farmer-focused shop hero */}
      <section
        className="relative hidden overflow-hidden bg-primary py-12 text-primary-foreground md:block md:py-16"
        style={{
          backgroundImage: "url('https://annapurnaagroindustries.com/wp-content/uploads/2025/04/6-8.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/65" />
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border-[45px] border-secondary/10" />
        <div className="container relative z-10">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Leaf className="h-3.5 w-3.5 text-secondary" /> {t("shop.badge")}
            </div>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">{t("shop.title")}</h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/80 md:text-base">{t("shop.description")}</p>
            <div className="mt-6 grid max-w-xl grid-cols-3 gap-2 text-[11px] font-semibold sm:text-sm">
              <span className="flex items-center gap-1.5 rounded-lg bg-black/15 px-2.5 py-2.5"><ShieldCheck className="h-4 w-4 shrink-0 text-secondary" /> {t("shop.quality")}</span>
              <span className="flex items-center gap-1.5 rounded-lg bg-black/15 px-2.5 py-2.5"><Truck className="h-4 w-4 shrink-0 text-secondary" /> {t("shop.delivery")}</span>
              <span className="flex items-center gap-1.5 rounded-lg bg-black/15 px-2.5 py-2.5"><Leaf className="h-4 w-4 shrink-0 text-secondary" /> {t("shop.trusted")}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container py-6 md:py-10">
        <div className="mb-6 rounded-2xl border border-border/70 bg-card p-3 shadow-sm md:p-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative min-w-0 flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={searchParam}
                onChange={(event) => updateSearch(event.target.value)}
                placeholder={t("shop.search")}
                className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-10 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
              {searchParam && <button onClick={() => updateSearch("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted"><X className="h-4 w-4" /></button>}
            </label>
            <div className="flex gap-2">
              <button onClick={() => setShowFilters(!showFilters)} className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-semibold md:hidden">
                <SlidersHorizontal className="h-4 w-4" /> {t("shop.categories")}
              </button>
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products" className="h-11 flex-1 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary sm:min-w-48">
                {sortOptions.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden">
            {categories.slice(0, 7).map((cat) => (
              <button key={cat.name} onClick={() => selectCategory(cat.name)} className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${categoryParam === cat.name ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                {t(`category.${cat.name}`, cat.name)} <span className="opacity-70">{cat.count}</span>
              </button>
            ))}
          </div>
        </div>

        {showFilters && (
          <div className="mb-5 rounded-2xl border border-primary/15 bg-card p-4 shadow-lg md:hidden">
            <div className="mb-3 flex items-center justify-between"><h2 className="font-bold">{t("shop.allCategories")}</h2><button onClick={() => setShowFilters(false)} className="rounded-full bg-muted p-1.5"><X className="h-4 w-4" /></button></div>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => <button key={cat.name} onClick={() => selectCategory(cat.name)} className={`rounded-lg border px-3 py-2.5 text-left text-xs font-semibold ${categoryParam === cat.name ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}>{t(`category.${cat.name}`, cat.name)} <span className="opacity-60">({cat.count})</span></button>)}
            </div>
          </div>
        )}

        <div className="flex gap-7">
          {/* Sidebar */}
          <aside className="hidden w-64 shrink-0 md:block">
            <div className="sticky top-36 rounded-2xl border border-border/70 bg-card p-4 shadow-sm">
              <div className="mb-4 flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary"><SlidersHorizontal className="h-4 w-4" /></span><div><h3 className="font-bold text-foreground">Categories</h3><p className="text-[11px] text-muted-foreground">Find the right equipment</p></div></div>
              <ul className="space-y-1">
                {categories.map((cat) => (
                  <li key={cat.name}>
                    <button
                      onClick={() => selectCategory(cat.name)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                        categoryParam === cat.name
                          ? "bg-secondary text-secondary-foreground font-semibold"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <span>{t(`category.${cat.name}`, cat.name)}</span><span className="rounded-full bg-black/5 px-2 py-0.5 text-[10px] opacity-70">{cat.count}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1">
            <div className="mb-5 flex items-end justify-between gap-3">
              <div><p className="text-xs font-semibold uppercase tracking-wider text-primary">{t("shop.collection")}</p><h2 className="mt-0.5 text-xl font-black text-foreground sm:text-2xl">{categoryParam === "All" ? t("shop.allProducts") : t(`category.${categoryParam}`, categoryParam)}</h2></div>
              <p className="shrink-0 rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-muted-foreground">{filteredProducts.length} {t("shop.products")}</p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-muted/30 py-20 text-center">
                <PackageSearch className="mx-auto h-10 w-10 text-muted-foreground/60" />
                <p className="mt-3 text-lg font-bold text-foreground">{t("shop.noProducts")}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t("shop.tryAgain")}</p>
                <button
                  onClick={() => { setSearchParams({}); }}
                  className="mt-4 px-6 py-2 bg-secondary text-secondary-foreground rounded-lg font-medium text-sm"
                >
                  {t("shop.clear")}
                </button>
              </div>
            ) : (
              <div className="shop-products-grid grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Shop;
