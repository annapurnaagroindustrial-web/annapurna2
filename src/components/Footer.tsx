import { Link } from "react-router-dom";
import { ArrowRight, Award, ChevronDown, Mail, MapPin, Phone, ShieldCheck, Truck } from "lucide-react";
import logo from "@/assets/annapurna-agro-industries-logo-128.png";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

const GOOGLE_BUSINESS_URL = "https://www.google.com/maps/place/Annapurna+Agri+Tools/@16.6697572,78.4924993,17z/data=!3m1!4b1!4m6!3m5!1s0x3bca5d822908f013:0x3bc76ebe6a602518!8m2!3d16.6697572!4d78.4924993!16s%2Fg%2F11h8ft_m7q";

const Footer = () => {
  const { t } = useLanguage();
  const quickLinks = [
    [t("nav.home"), "/"], [t("common.products"), "/shop"], [t("nav.about"), "/about"],
    [t("nav.blog"), "/blog"], [t("nav.contact"), "/contact"],
    ["Service Areas", "/service-areas"],
    ["Telangana", "/telangana"], ["Andhra Pradesh", "/andhra-pradesh"],
  ];
  const equipmentLinks = [
    ["Tractor Mounted Sprayers", "/farm-equipment/tractor-mounted-sprayers"],
    ["Rotavators", "/farm-equipment/rotavators"],
    ["Ploughs & Cultivators", "/farm-equipment/ploughs-and-cultivators"],
    ["Seed Drills & Threshers", "/farm-equipment/seed-drills-threshers-and-weeders"],
  ];

  return (
    <footer className="site-footer">
      <div className="site-footer__backdrop" aria-hidden="true" />
      <div className="container relative z-10 pt-10 md:pt-14">
        <div className="site-footer__cta">
          <div>
            <span>{t("footer.guidance")}</span>
            <h2>{t("footer.ctaTitle")}</h2>
            <p>{t("footer.ctaText")}</p>
          </div>
          <a href="https://wa.me/919885291682?text=Hi!%20I%20need%20help%20choosing%20farm%20equipment." target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-5 w-5" /> {t("footer.chat")} <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="site-footer__trust">
          <div><ShieldCheck /><span><strong>{t("footer.trusted")}</strong><small>{t("footer.trustedText")}</small></span></div>
          <div><Truck /><span><strong>{t("header.delivery")}</strong><small>{t("footer.deliveryText")}</small></span></div>
          <div><Award /><span><strong>{t("header.warranty")}</strong><small>{t("footer.warrantyText")}</small></span></div>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <div className="site-footer__logo">
              <span><img src={logo} alt="Annapurna Agro Industries logo" width="128" height="128" loading="lazy" decoding="async" /></span>
              <div><h3>Annapurna Agro Industries</h3><p>{t("footer.certified")}</p></div>
            </div>
            <p>{t("footer.description")}</p>
          </div>

          <div className="hidden md:block">
            <h4>{t("footer.quick")}</h4>
            <ul>{quickLinks.map(([label, href]) => <li key={href}><Link to={href}>{label}<ArrowRight /></Link></li>)}</ul>
          </div>

          <div className="hidden md:block">
            <h4>{t("footer.services")}</h4>
            <ul>{equipmentLinks.map(([label, href]) => <li key={href}><Link to={href}>{label}<ArrowRight /></Link></li>)}</ul>
          </div>

          <div className="site-footer__contact">
            <h4>{t("footer.contact")}</h4>
            <a href="tel:+919885291682"><Phone /><span><small>{t("footer.callTeam")}</small>+91-9885291682</span></a>
            <a href="mailto:info@annapurnaagroindustries.com"><Mail /><span><small>{t("footer.emailUs")}</small>info@annapurnaagroindustries.com</span></a>
            <a href={GOOGLE_BUSINESS_URL} target="_blank" rel="noopener noreferrer" aria-label="View Annapurna Agri Tools on Google Maps"><MapPin /><span><small>{t("footer.visitUs")}</small>{t("footer.location")}</span></a>
          </div>

          <div className="site-footer__mobile-menus md:hidden">
            <details><summary>{t("footer.quick")}<ChevronDown /></summary><ul>{quickLinks.map(([label, href]) => <li key={href}><Link to={href}>{label}</Link></li>)}</ul></details>
            <details><summary>{t("footer.services")}<ChevronDown /></summary><ul>{equipmentLinks.map(([label, href]) => <li key={href}><Link to={href}>{label}</Link></li>)}</ul></details>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container">
          <span>© 2025 Annapurna Agro Industries. {t("footer.rights")}</span>
          <span>{t("footer.developed")} <a href="https://octaleads.com" target="_blank" rel="noopener noreferrer">Octaleads Pvt. Ltd.</a></span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
