import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ChevronDown } from "lucide-react";
import logo from "@/assets/annapurna-agro-industries-logo.png";
import { useLanguage } from "@/context/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
  <footer
    className="site-footer relative text-primary-foreground"
    style={{
      backgroundImage: "url('https://annapurnaagroindustries.com/wp-content/uploads/2025/03/A-vibrant-agricultural-scene.webp')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <div className="absolute inset-0 bg-primary/90" />
    <div className="container relative z-10 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="Annapurna Agro Industries logo" width="150" height="60" loading="lazy" decoding="async" className="h-10 w-auto brightness-200" />
            <div>
              <h3 className="font-bold">Annapurna Agro Industries</h3>
              <p className="text-xs opacity-70">ISO Certified & Govt. Approved</p>
            </div>
          </div>
          <p className="text-sm opacity-80 leading-relaxed">
            {t("footer.description")}
          </p>
        </div>

        {/* Quick Links */}
        <div className="hidden md:block">
          <h4 className="mb-4 font-bold">{t("footer.quick")}</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/" className="hover:opacity-100 transition-opacity">Home</Link></li>
            <li><Link to="/shop" className="hover:opacity-100 transition-opacity">Shop</Link></li>
            <li><Link to="/about" className="hover:opacity-100 transition-opacity">About Us</Link></li>
            <li><Link to="/blog" className="hover:opacity-100 transition-opacity">Blog</Link></li>
            <li><Link to="/contact" className="hover:opacity-100 transition-opacity">Contact Us</Link></li>
            <li><a href="https://annapurnaagroindustries.com/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">Sitemap</a></li>
          </ul>
        </div>

        {/* Services */}
        <div className="hidden md:block">
          <h4 className="mb-4 font-bold">{t("footer.services")}</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>Govt. Subsidy Available</li>
            <li>Loan Facility Available</li>
            <li>Door Step Service</li>
            <li>1 Year Warranty</li>
            <li>Chemical, Labor & Time Saving</li>
          </ul>
        </div>

        {/* Compact mobile menus */}
        <div className="space-y-2 md:hidden">
          <details className="group overflow-hidden rounded-lg border border-primary-foreground/20 bg-primary-foreground/[0.06]">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-bold [&::-webkit-details-marker]:hidden">
              {t("footer.quick")}
              <ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <ul className="space-y-3 border-t border-primary-foreground/15 px-4 py-4 text-sm opacity-80">
              <li><Link to="/" className="block hover:opacity-100">Home</Link></li>
              <li><Link to="/shop" className="block hover:opacity-100">Shop</Link></li>
              <li><Link to="/about" className="block hover:opacity-100">About Us</Link></li>
              <li><Link to="/blog" className="block hover:opacity-100">Blog</Link></li>
              <li><Link to="/contact" className="block hover:opacity-100">Contact Us</Link></li>
              <li><a href="https://annapurnaagroindustries.com/sitemap.xml" target="_blank" rel="noopener noreferrer" className="block hover:opacity-100">Sitemap</a></li>
            </ul>
          </details>

          <details className="group overflow-hidden rounded-lg border border-primary-foreground/20 bg-primary-foreground/[0.06]">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-bold [&::-webkit-details-marker]:hidden">
              {t("footer.services")}
              <ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <ul className="space-y-3 border-t border-primary-foreground/15 px-4 py-4 text-sm opacity-80">
              <li>Govt. Subsidy Available</li>
              <li>Loan Facility Available</li>
              <li>Door Step Service</li>
              <li>1 Year Warranty</li>
              <li>Chemical, Labor &amp; Time Saving</li>
            </ul>
          </details>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold mb-4">{t("footer.contact")}</h4>
          <ul className="space-y-3 text-sm opacity-80">
            <li className="flex items-start gap-2">
              <Phone className="h-4 w-4 mt-0.5 shrink-0" />
              <a href="tel:+919885291682" className="hover:opacity-100">+91-9885291682</a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="h-4 w-4 mt-0.5 shrink-0" />
              <a href="mailto:info@annapurnaagroindustries.com" className="hover:opacity-100">info@annapurnaagroindustries.com</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
              <span>Kalwakurthy, Telangana, India</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div className="border-t border-primary-foreground/10 relative z-10">
      <div className="container py-4 text-center text-sm opacity-60 sm:flex sm:items-center sm:justify-center sm:gap-1">
        <span>© 2025 Annapurna Agro Industries. {t("footer.rights")}</span>
        <span className="mt-1 block sm:mt-0 sm:inline">
          <span className="hidden sm:inline">| </span>
          {t("footer.developed")}{" "}
          <a href="https://octaleads.com" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-100">Octaleads Pvt. Ltd.</a>
        </span>
      </div>
    </div>
  </footer>
  );
};

export default Footer;
