import { Link } from "react-router-dom";
import { ArrowRight, Award, ChevronDown, Mail, MapPin, Phone, ShieldCheck, Truck } from "lucide-react";
import logo from "@/assets/annapurna-agro-industries-logo.png";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";

const quickLinks = [
  ["Home", "/"], ["Products", "/shop"], ["About Us", "/about"],
  ["Blog", "/blog"], ["Contact Us", "/contact"],
];

const services = ["Government Subsidy Guidance", "Loan Facility Support", "Door Step Service", "1 Year Warranty", "Spare Parts & Expert Support"];

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="site-footer__backdrop" aria-hidden="true" />
      <div className="container relative z-10 pt-10 md:pt-14">
        <div className="site-footer__cta">
          <div>
            <span>FARM EQUIPMENT GUIDANCE</span>
            <h2>Not sure which machine fits your farm?</h2>
            <p>Speak directly with our agricultural equipment experts.</p>
          </div>
          <a href="https://wa.me/919885291682?text=Hi!%20I%20need%20help%20choosing%20farm%20equipment." target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-5 w-5" /> Chat with an Expert <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="site-footer__trust">
          <div><ShieldCheck /><span><strong>Trusted Quality</strong><small>Durable farm machinery</small></span></div>
          <div><Truck /><span><strong>Door Step Service</strong><small>Support at your farm</small></span></div>
          <div><Award /><span><strong>1 Year Warranty</strong><small>Reliable after-sales care</small></span></div>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <div className="site-footer__logo">
              <span><img src={logo} alt="Annapurna Agro Industries logo" width="150" height="60" loading="lazy" decoding="async" /></span>
              <div><h3>Annapurna Agro Industries</h3><p>ISO Certified &amp; Govt. Approved</p></div>
            </div>
            <p>{t("footer.description")}</p>
          </div>

          <div className="hidden md:block">
            <h4>{t("footer.quick")}</h4>
            <ul>{quickLinks.map(([label, href]) => <li key={href}><Link to={href}>{label}<ArrowRight /></Link></li>)}</ul>
          </div>

          <div className="hidden md:block">
            <h4>{t("footer.services")}</h4>
            <ul>{services.map((service) => <li key={service}><span className="site-footer__dot" />{service}</li>)}</ul>
          </div>

          <div className="site-footer__contact">
            <h4>{t("footer.contact")}</h4>
            <a href="tel:+919885291682"><Phone /><span><small>Call our team</small>+91-9885291682</span></a>
            <a href="mailto:info@annapurnaagroindustries.com"><Mail /><span><small>Email us</small>info@annapurnaagroindustries.com</span></a>
            <div><MapPin /><span><small>Visit us</small>Kalwakurthy, Telangana, India</span></div>
          </div>

          <div className="site-footer__mobile-menus md:hidden">
            <details><summary>{t("footer.quick")}<ChevronDown /></summary><ul>{quickLinks.map(([label, href]) => <li key={href}><Link to={href}>{label}</Link></li>)}</ul></details>
            <details><summary>{t("footer.services")}<ChevronDown /></summary><ul>{services.map((service) => <li key={service}>{service}</li>)}</ul></details>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container">
          <span>© 2025 Annapurna Agro Industries. {t("footer.rights")} · <a href="/privacy-policy.html">Privacy Policy</a></span>
          <span>{t("footer.developed")} <a href="https://octaleads.com" target="_blank" rel="noopener noreferrer">Octaleads Pvt. Ltd.</a></span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
