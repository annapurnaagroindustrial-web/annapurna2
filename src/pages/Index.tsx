import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/ProductCard";
import HeroBanner from "@/components/HeroBanner";
import { motion } from "framer-motion";

const Index = () => {
  const { products, categories } = useProducts();
  const trendingProducts = products.filter((p) => p.badge || p.rating >= 4.5).slice(0, 4);
  const allProducts = products.slice(0, 8);

  return (
    <main>
      <HeroBanner />

      {/* Categories strip */}
      <section className="py-8 bg-card">
        <div className="container">
          <h2 className="text-2xl font-bold text-foreground mb-6">Shop by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {categories.filter(c => c.name !== "All").slice(0, 7).map((cat, i) => (
              <Link
                key={cat.name}
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="flex flex-col items-center gap-2 p-4 bg-muted rounded-xl hover:bg-secondary/10 hover:border-secondary border border-transparent transition-all text-center"
              >
                <span className="text-sm font-semibold text-foreground">{cat.name}</span>
                <span className="text-xs text-muted-foreground">{cat.count} products</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="py-10">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Trending Products</h2>
              <p className="text-sm text-muted-foreground">Most popular equipment this season</p>
            </div>
            <Link to="/shop" className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trendingProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* About banner */}
      <section className="py-12 bg-card">
        <div className="container">
          <div className="bg-primary rounded-2xl p-8 md:p-12 text-primary-foreground">
            <div className="max-w-2xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">About Annapurna Agro Industries</h2>
              <p className="opacity-80 mb-2 leading-relaxed">
                For the first time in Telangana, an ISO-certified and government-approved company manufacturing Tractor Mounted Sprayers.
              </p>
              <p className="opacity-80 mb-6 leading-relaxed">
                "When Farmers Grow, the Nation Grows." Our dedicated team of engineers and experts work tirelessly to design products that help farmers reduce labor costs and maximize productivity.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { num: "40+", label: "Products" },
                  { num: "1000+", label: "Happy Farmers" },
                  { num: "14+", label: "Categories" },
                  { num: "1 Year", label: "Warranty" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-2xl font-bold text-secondary">{stat.num}</p>
                    <p className="text-xs opacity-70">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Products */}
      <section className="py-10">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">All Products</h2>
            <Link to="/shop" className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              See All 40+ Products <ArrowRight className="h-4 w-4" />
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
      <section className="py-10 bg-card">
        <div className="container">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Efficient Equipment",
                desc: "Top-quality agricultural machinery including tractor-mounted sprayers, rotavators, and cultivators designed to improve farming efficiency.",
              },
              {
                title: "Secure Transactions",
                desc: "We prioritize customer satisfaction and security with smooth, reliable payment and ordering processes.",
              },
              {
                title: "Dedicated Support",
                desc: "Our expert team is always available with inquiries, product details, and after-sales support for your farming needs.",
              },
            ].map((feature) => (
              <motion.div
                key={feature.title}
                whileHover={{ y: -4 }}
                className="p-6 bg-background rounded-xl border border-border text-center"
              >
                <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
