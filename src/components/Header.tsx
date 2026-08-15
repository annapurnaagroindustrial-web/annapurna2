import { useState, useRef, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Menu, X, Phone, Tractor, Wheat, Landmark, Truck, ShieldCheck, ChevronDown, Languages } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useProducts } from "@/hooks/useProducts";
import logo from "@/assets/annapurna-agro-industries-logo-128.png";
import { slugify } from "@/lib/utils";
import { useSiteTheme } from "@/context/SiteThemeContext";
import { languageOptions, useLanguage } from "@/context/LanguageContext";

const Header = () => {
  const { theme } = useSiteTheme();
  const { language, setLanguage, t } = useLanguage();
  const { products, categories } = useProducts();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const searchRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  const scrollTransitionUntil = useRef(0);
  const navigate = useNavigate();

  const suggestions = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 6);
  }, [searchQuery, products]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    let ticking = false;

    const updateHeader = () => {
      const currentScrollY = Math.max(window.scrollY, 0);
      const distance = currentScrollY - lastScrollY.current;

      if (Date.now() < scrollTransitionUntil.current) {
        ticking = false;
        return;
      } else if (mobileMenuOpen || currentScrollY < 80) {
        setHeaderVisible(true);
        lastScrollY.current = currentScrollY;
      } else if (distance > 48) {
        setHeaderVisible(false);
        setShowSuggestions(false);
        scrollTransitionUntil.current = Date.now() + 400;
        lastScrollY.current = currentScrollY;
      } else if (distance < -48) {
        setHeaderVisible(true);
        scrollTransitionUntil.current = Date.now() + 400;
        lastScrollY.current = currentScrollY;
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="site-header sticky top-0 z-50" data-header-theme={theme}>
      {/* Top bar */}
      <div className={`site-header__top overflow-hidden bg-primary text-primary-foreground transition-[max-height,opacity] duration-300 ease-out ${headerVisible ? "max-h-12 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="container flex items-center justify-between py-2 text-xs">
          <div className="flex items-center gap-2">
            <Phone className="h-3 w-3" />
            <span>{t("header.call")} | +91-9885291682</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <span className="flex items-center gap-2"><Landmark className="h-4 w-4" /> {t("header.govt")}</span>
            <span>•</span>
            <span className="flex items-center gap-2"><Truck className="h-4 w-4" /> {t("header.delivery")}</span>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <ShieldCheck className="h-4 w-4" /><span>{t("header.warranty")}</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="site-header__main bg-card shadow-sm border-b border-border">
        <div className="site-header__main-inner container flex items-center gap-2 py-3 md:gap-5 lg:py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src={logo} alt="Annapurna Agro Industries agricultural equipment manufacturer logo" width="128" height="128" loading="eager" decoding="async" className="h-9 w-9 object-contain md:h-14 md:w-14" />
            <div className="hidden lg:block">
              <p className="text-sm font-bold text-foreground leading-tight">Annapurna Agro</p>
              <p className="text-xs text-muted-foreground">Industries</p>
            </div>
          </Link>

          <nav className="site-header__desktop-links hidden flex-1 items-center justify-center gap-5 lg:flex xl:gap-7">
            <Link to="/" className="site-header__desktop-link site-header__desktop-link--active">{t("nav.home")}</Link>
            <div className="group relative">
              <Link to="/shop" className="site-header__desktop-link flex items-center gap-1" aria-haspopup="true">
                {t("nav.shop")} <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
              </Link>
              <div className="invisible absolute left-1/2 top-full z-[70] w-[32rem] -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-2xl">
                  <Link to="/shop" className="mb-2 flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90">
                    <span>{t("header.shopAll")}</span><span>{products.length} {t("shop.products")}</span>
                  </Link>
                  <div className="grid grid-cols-2 gap-1">
                    {categories.filter((category) => category.name !== "All").map((category) => (
                      <Link
                        key={category.name}
                        to={`/shop?category=${encodeURIComponent(category.name)}`}
                        className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-foreground transition hover:bg-primary/10 hover:text-primary"
                      >
                        <span>{t(`category.${category.name}`, category.name)}</span>
                        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">{category.count}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <Link to="/about" className="site-header__desktop-link">{t("nav.about")}</Link>
            <Link to="/contact" className="site-header__desktop-link">{t("nav.services")}</Link>
            <Link to="/blog" className="site-header__desktop-link">{t("nav.subsidy")}</Link>
            <Link to="/contact" className="site-header__desktop-link">{t("nav.contact")}</Link>
          </nav>

          {/* Search */}
          <div ref={searchRef} className="site-header__search relative min-w-0 flex-1 lg:flex-[0_1_17rem]">
            <form onSubmit={handleSearch}>
              <div className="flex">
                <input
                  type="text"
                  placeholder={t("header.search")}
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setShowSuggestions(true); }}
                  onFocus={() => setShowSuggestions(true)}
                  className="w-full px-3 md:px-4 py-2 md:py-2.5 rounded-l-lg border-2 border-r-0 border-secondary bg-card text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-secondary"
                />
                <button
                  type="submit"
                  className="px-3 md:px-5 py-2 md:py-2.5 bg-secondary text-secondary-foreground rounded-r-lg hover:opacity-90 transition-opacity shrink-0"
                >
                  <Search className="h-4 w-4 md:h-5 md:w-5" />
                </button>
              </div>
            </form>
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-50 overflow-hidden">
                {suggestions.map((p) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.slug || slugify(p.name)}`}
                    onClick={() => { setShowSuggestions(false); setSearchQuery(""); }}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted transition-colors"
                  >
                    <img src={p.image} alt={`${p.name} farm equipment`} width="40" height="40" loading="lazy" decoding="async" className="w-10 h-10 object-contain rounded" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.category}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="ml-auto flex shrink-0 items-center gap-2 md:gap-3">
            <a
              href="https://wa.me/919885291682?text=Hi!%20I'm%20interested%20in%20your%20agricultural%20equipment.%20Can%20you%20help%20me?"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1 text-sm text-[#25D366] hover:opacity-80 transition-colors"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span className="hidden lg:inline">WhatsApp</span>
            </a>

            <label className="hidden items-center gap-1 rounded-lg border border-border bg-background px-2 py-1.5 md:flex" title={t("header.language")}>
              <Languages className="h-4 w-4 text-primary" />
              <select value={language} onChange={(event) => setLanguage(event.target.value as typeof language)} className="max-w-[82px] bg-transparent text-xs font-semibold text-foreground outline-none">
                {languageOptions.map((option) => <option key={option.code} value={option.code}>{option.label}</option>)}
              </select>
            </label>

            <button
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="md:hidden text-foreground"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Category nav */}
      <nav className="site-header__nav hidden bg-primary text-primary-foreground">
        <div className="container flex items-center gap-1 overflow-x-auto py-2">
          <Link to="/shop" className="px-3 py-1.5 text-sm font-medium hover:bg-primary-foreground/10 rounded transition-colors whitespace-nowrap">
            {t("home.allProducts")}
          </Link>
          {categories.filter(c => c.name !== "All").slice(0, 6).map((cat) => (
            <Link
              key={cat.name}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="px-3 py-1.5 text-sm hover:bg-primary-foreground/10 rounded transition-colors whitespace-nowrap"
            >
              {t(`category.${cat.name}`, cat.name)}
            </Link>
          ))}
          <Link to="/about" className="px-3 py-1.5 text-sm hover:bg-primary-foreground/10 rounded transition-colors whitespace-nowrap">{t("nav.about")}</Link>
          <Link to="/blog" className="px-3 py-1.5 text-sm hover:bg-primary-foreground/10 rounded transition-colors whitespace-nowrap">{t("nav.blog")}</Link>
          <Link to="/contact" className="px-3 py-1.5 text-sm hover:bg-primary-foreground/10 rounded transition-colors whitespace-nowrap">{t("nav.contact")}</Link>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="farmer-mobile-menu absolute inset-x-0 top-full max-h-[calc(100vh-6rem)] overflow-y-auto border-b border-border bg-card shadow-2xl md:hidden">
          <div className="farmer-mobile-menu__field" aria-hidden="true">
            <Wheat className="h-4 w-4" />
            <span>{t("header.explore")}</span>
            <Tractor className="farmer-mobile-menu__tractor h-5 w-5" />
          </div>
          <div className="farmer-mobile-menu__links container space-y-1 py-3">
            <div className="farmer-mobile-menu__item flex items-center justify-between rounded-lg border border-primary/10 bg-primary/[0.035] px-3 py-2">
              <span className="flex items-center gap-2 text-sm font-semibold"><Languages className="h-4 w-4 text-primary" />{t("header.language")}</span>
              <select value={language} onChange={(event) => setLanguage(event.target.value as typeof language)} className="rounded-md border border-border bg-background px-2 py-1.5 text-xs font-semibold outline-none">
                {languageOptions.map((option) => <option key={option.code} value={option.code}>{option.label}</option>)}
              </select>
            </div>
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="farmer-mobile-menu__item block rounded-lg px-3 py-2.5 text-sm font-semibold text-foreground hover:bg-primary/5">{t("nav.home")}</Link>
            <details className="farmer-mobile-menu__item group rounded-lg border border-primary/10 bg-primary/[0.035]">
              <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-semibold text-foreground">
                {t("nav.shop")}<ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="grid grid-cols-2 gap-1 border-t border-primary/10 p-2">
                <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="col-span-2 rounded-md bg-primary px-3 py-2 text-xs font-bold text-primary-foreground">{t("header.shopAll")}</Link>
                {categories.filter((category) => category.name !== "All").map((category) => (
                  <Link key={category.name} to={`/shop?category=${encodeURIComponent(category.name)}`} onClick={() => setMobileMenuOpen(false)} className="flex min-h-10 items-center justify-between gap-1 rounded-md px-2.5 py-2 text-xs font-semibold text-foreground hover:bg-primary/10">
                    <span>{t(`category.${category.name}`, category.name)}</span><span className="text-[10px] text-muted-foreground">{category.count}</span>
                  </Link>
                ))}
              </div>
            </details>

            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="farmer-mobile-menu__item block rounded-lg px-3 py-2.5 text-sm font-semibold text-foreground hover:bg-primary/5">{t("nav.about")}</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="farmer-mobile-menu__item block rounded-lg px-3 py-2.5 text-sm font-semibold text-foreground hover:bg-primary/5">{t("nav.services")}</Link>
            <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="farmer-mobile-menu__item block rounded-lg px-3 py-2.5 text-sm font-semibold text-foreground hover:bg-primary/5">{t("nav.subsidy")}</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="farmer-mobile-menu__item block rounded-lg px-3 py-2.5 text-sm font-semibold text-foreground hover:bg-primary/5">{t("nav.contact")}</Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
