import { Home, LayoutGrid, Phone } from "lucide-react";
import { NavLink } from "react-router-dom";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const MobileAppNav = () => (
  <nav className="mobile-app-nav" aria-label="Mobile app navigation">
    <NavLink to="/" end className={({ isActive }) => isActive ? "is-active" : ""}><Home /><span>Home</span></NavLink>
    <NavLink to="/shop" className={({ isActive }) => isActive ? "is-active" : ""}><LayoutGrid /><span>Products</span></NavLink>
    <a href="tel:+919885291682"><Phone /><span>Call</span></a>
    <a href="https://wa.me/919885291682?text=Hi!%20I%20need%20help%20with%20farm%20equipment." target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-[18px] w-[18px]" /><span>WhatsApp</span></a>
  </nav>
);

export default MobileAppNav;
