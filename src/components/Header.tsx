import { useState, useRef, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Search, Menu, X, User, Heart, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useCart } from "@/context/CartContext";
import { useProducts } from "@/hooks/useProducts";
import logo from "@/assets/logo.png";

const Header = () => {
  const { totalItems, setIsCartOpen } = useCart();
  const { products, categories } = useProducts();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="container flex items-center justify-between py-1 text-xs">
          <div className="flex items-center gap-2">
            <Phone className="h-3 w-3" />
            <span>Call: +91-9052488499</span>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <span>ISO Certified & Govt. Approved</span>
            <span>•</span>
            <span>Free Delivery on Select Items</span>
          </div>
          <div className="flex items-center gap-3">
            <span>Govt. Subsidy Available</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-card shadow-sm border-b border-border">
        <div className="container flex items-center gap-2 md:gap-4 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src={logo} alt="Annapurna Agro Industries" className="h-8 md:h-10 w-auto" />
            <div className="hidden lg:block">
              <h1 className="text-sm font-bold text-foreground leading-tight">Annapurna Agro</h1>
              <p className="text-xs text-muted-foreground">Industries</p>
            </div>
          </Link>

          {/* Search */}
          <div ref={searchRef} className="flex-1 min-w-0 relative">
            <form onSubmit={handleSearch}>
              <div className="flex">
                <input
                  type="text"
                  placeholder="Search products..."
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
                    to={`/product/${p.id}`}
                    onClick={() => { setShowSuggestions(false); setSearchQuery(""); }}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted transition-colors"
                  >
                    <img src={p.image} alt={p.name} className="w-10 h-10 object-contain rounded" />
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
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <Link to="/account/wishlist" className="hidden md:flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Heart className="h-5 w-5" />
              <span className="hidden lg:inline">Wishlist</span>
            </Link>
            <Link to="/account" className="hidden md:flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <User className="h-5 w-5" />
              <span className="hidden lg:inline">Account</span>
            </Link>
            <a
              href="https://wa.me/919052488499?text=Hi!%20I'm%20interested%20in%20your%20agricultural%20equipment.%20Can%20you%20help%20me?"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1 text-sm text-[#25D366] hover:opacity-80 transition-colors"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span className="hidden lg:inline">WhatsApp</span>
            </a>
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-foreground"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Category nav */}
      <nav className="bg-primary text-primary-foreground hidden md:block">
        <div className="container flex items-center gap-1 overflow-x-auto py-2">
          <Link to="/shop" className="px-3 py-1.5 text-sm font-medium hover:bg-primary-foreground/10 rounded transition-colors whitespace-nowrap">
            All Products
          </Link>
          {categories.filter(c => c.name !== "All").slice(0, 6).map((cat) => (
            <Link
              key={cat.name}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="px-3 py-1.5 text-sm hover:bg-primary-foreground/10 rounded transition-colors whitespace-nowrap"
            >
              {cat.name}
            </Link>
          ))}
          <Link to="/about" className="px-3 py-1.5 text-sm hover:bg-primary-foreground/10 rounded transition-colors whitespace-nowrap">About Us</Link>
          <Link to="/blog" className="px-3 py-1.5 text-sm hover:bg-primary-foreground/10 rounded transition-colors whitespace-nowrap">Blog</Link>
          <Link to="/contact" className="px-3 py-1.5 text-sm hover:bg-primary-foreground/10 rounded transition-colors whitespace-nowrap">Contact</Link>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-b border-border shadow-lg">
          <div className="container py-4 space-y-2">
            <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-foreground">All Products</Link>
            {categories.filter(c => c.name !== "All").map((cat) => (
              <Link
                key={cat.name}
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm text-muted-foreground hover:text-foreground"
              >
                {cat.name} ({cat.count})
              </Link>
            ))}
            <div className="border-t border-border pt-2 mt-2">
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-foreground">About Us</Link>
              <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-foreground">Blog</Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-foreground">Contact Us</Link>
            </div>
            <div className="border-t border-border pt-2 mt-2">
              <Link to="/account/wishlist" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 py-2 text-sm font-medium text-foreground">
                <Heart className="h-4 w-4" /> Wishlist
              </Link>
              <Link to="/account" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 py-2 text-sm font-medium text-foreground">
                <User className="h-4 w-4" /> My Account
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
