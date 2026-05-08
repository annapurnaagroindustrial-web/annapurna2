import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer
    className="relative text-primary-foreground"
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
            <img src={logo} alt="Annapurna Agro" className="h-10 w-auto brightness-200" />
            <div>
              <h3 className="font-bold">Annapurna Agro Industries</h3>
              <p className="text-xs opacity-70">ISO Certified & Govt. Approved</p>
            </div>
          </div>
          <p className="text-sm opacity-80 leading-relaxed">
            For the first time in Telangana, manufacturing Tractor Mounted Sprayers. When Farmers Grow, the Nation Grows.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold mb-4">Quick Links</h4>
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
        <div>
          <h4 className="font-bold mb-4">Our Services</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>Govt. Subsidy Available</li>
            <li>Loan Facility Available</li>
            <li>Door Step Service</li>
            <li>1 Year Warranty</li>
            <li>Chemical, Labor & Time Saving</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm opacity-80">
            <li className="flex items-start gap-2">
              <Phone className="h-4 w-4 mt-0.5 shrink-0" />
              <a href="tel:+919052488499" className="hover:opacity-100">+91-9052488499</a>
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
      <div className="container py-4 text-center text-sm opacity-60">
        © 2025 Annapurna Agro Industries. All rights reserved. | Developed by{" "}
        <a href="https://octaleads.com" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-100">Octaleads Pvt. Ltd.</a>
      </div>
    </div>
  </footer>
);

export default Footer;
