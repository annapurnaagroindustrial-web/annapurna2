import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Grid3X3, LayoutList } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/ProductCard";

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
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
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
  };

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section
        className="relative bg-primary text-primary-foreground py-12"
        style={{
          backgroundImage: "url('https://annapurnaagroindustries.com/wp-content/uploads/2025/04/6-8.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-primary/85" />
        <div className="container relative z-10 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Our Products</h1>
          <p className="text-sm opacity-80">
            Home / <span className="font-medium">Shop</span>
            {categoryParam !== "All" && <> / <span className="font-medium">{categoryParam}</span></>}
            {searchParam && <> / Search: "<span className="font-medium">{searchParam}</span>"</>}
          </p>
        </div>
      </section>

      <div className="container py-6">
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className={`${showFilters ? "block" : "hidden"} md:block w-64 shrink-0`}>
            <div className="bg-card rounded-lg border border-border p-4 sticky top-40">
              <h3 className="font-bold text-foreground mb-4">Categories</h3>
              <ul className="space-y-1">
                {categories.map((cat) => (
                  <li key={cat.name}>
                    <button
                      onClick={() => selectCategory(cat.name)}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                        categoryParam === cat.name
                          ? "bg-secondary text-secondary-foreground font-semibold"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      {cat.name} <span className="opacity-60">({cat.count})</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{filteredProducts.length}</span> products
              </p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="md:hidden flex items-center gap-1 px-3 py-2 bg-card border border-border rounded-md text-sm"
                >
                  <SlidersHorizontal className="h-4 w-4" /> Filters
                </button>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="px-3 py-2 bg-card border border-border rounded-md text-sm text-foreground"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-lg font-medium text-muted-foreground">No products found</p>
                <button
                  onClick={() => { setSearchParams({}); }}
                  className="mt-4 px-6 py-2 bg-secondary text-secondary-foreground rounded-lg font-medium text-sm"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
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
