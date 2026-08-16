import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/LanguageContext";

const GOOGLE_BUSINESS_URL = "https://www.google.com/maps/place/Annapurna+Agri+Tools/@16.6697572,78.4924993,17z/data=!3m1!4b1!4m6!3m5!1s0x3bca5d822908f013:0x3bc76ebe6a602518!8m2!3d16.6697572!4d78.4924993!16s%2Fg%2F11h8ft_m7q";

const Contact = () => {
  const { toast } = useToast();
  const { language, t } = useLanguage();
  const text = {
    en: { subtitle: "Get in touch with us", reach: "Reach out to us", address: "Address", call: "Call us at", hours: "Business hours", hoursValue: "Mon - Sat: 10:00 AM - 8:00 PM", chat: "Chat on WhatsApp", quick: "Quick response guaranteed", send: "Send us a message", name: "Name", namePlaceholder: "Your full name", mobile: "Mobile", message: "Your message", messagePlaceholder: "How can we help you?", submit: "Submit form", sending: "Sending...", sent: "Message sent!", reply: "We'll get back to you soon." },
    te: { subtitle: "మాతో సంప్రదించండి", reach: "మమ్మల్ని సంప్రదించండి", address: "చిరునామా", call: "కాల్ చేయండి", hours: "పని సమయాలు", hoursValue: "సోమ - శని: ఉదయం 10 - రాత్రి 8", chat: "వాట్సాప్‌లో చాట్ చేయండి", quick: "త్వరిత స్పందన అందుబాటులో ఉంది", send: "మాకు సందేశం పంపండి", name: "పేరు", namePlaceholder: "మీ పూర్తి పేరు", mobile: "మొబైల్", message: "మీ సందేశం", messagePlaceholder: "మేము మీకు ఎలా సహాయం చేయగలం?", submit: "సమర్పించండి", sending: "పంపుతోంది...", sent: "సందేశం పంపబడింది!", reply: "త్వరలో మిమ్మల్ని సంప్రదిస్తాము." },
    hi: { subtitle: "हमसे संपर्क करें", reach: "संपर्क विवरण", address: "पता", call: "हमें कॉल करें", hours: "कार्य समय", hoursValue: "सोम - शनि: सुबह 10 - रात 8", chat: "व्हाट्सऐप पर चैट करें", quick: "त्वरित उत्तर उपलब्ध", send: "हमें संदेश भेजें", name: "नाम", namePlaceholder: "आपका पूरा नाम", mobile: "मोबाइल", message: "आपका संदेश", messagePlaceholder: "हम आपकी कैसे सहायता कर सकते हैं?", submit: "फॉर्म भेजें", sending: "भेजा जा रहा है...", sent: "संदेश भेज दिया गया!", reply: "हम जल्द आपसे संपर्क करेंगे।" },
    kn: { subtitle: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ", reach: "ಸಂಪರ್ಕ ವಿವರಗಳು", address: "ವಿಳಾಸ", call: "ನಮಗೆ ಕರೆ ಮಾಡಿ", hours: "ವ್ಯವಹಾರ ಸಮಯ", hoursValue: "ಸೋಮ - ಶನಿ: ಬೆಳಿಗ್ಗೆ 10 - ರಾತ್ರಿ 8", chat: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ", quick: "ತ್ವರಿತ ಪ್ರತಿಕ್ರಿಯೆ ಲಭ್ಯ", send: "ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ", name: "ಹೆಸರು", namePlaceholder: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು", mobile: "ಮೊಬೈಲ್", message: "ನಿಮ್ಮ ಸಂದೇಶ", messagePlaceholder: "ನಾವು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?", submit: "ಫಾರ್ಮ್ ಸಲ್ಲಿಸಿ", sending: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...", sent: "ಸಂದೇಶ ಕಳುಹಿಸಲಾಗಿದೆ!", reply: "ನಾವು ಶೀಘ್ರದಲ್ಲೇ ಸಂಪರ್ಕಿಸುತ್ತೇವೆ." },
  }[language];
  const [form, setForm] = useState({ name: "", email: "", mobile: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast({ title: text.sent, description: text.reply });
      setForm({ name: "", email: "", mobile: "", message: "" });
      setLoading(false);
    }, 1000);
  };

  return (
    <main className="min-h-screen">
      {/* Breadcrumb */}
      <div className="hidden bg-card border-b border-border md:block">
        <div className="container py-3 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">{t("nav.home")}</Link> / <span className="text-foreground font-medium">{t("nav.contact")}</span>
        </div>
      </div>

      {/* Hero */}
      <section
        className="relative hidden py-16 text-primary-foreground md:block"
        style={{
          backgroundImage: "url('https://www.annapurnaagroindustries.com/wp-content/uploads/2025/04/3-1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-primary/85" />
        <div className="container relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            {t("nav.contact")}
          </motion.h1>
          <p className="text-lg opacity-80">{text.subtitle}</p>
        </div>
      </section>

      <section className="py-6 md:py-12">
        <div className="container">
          <div className="mx-auto grid max-w-5xl gap-7 md:grid-cols-2 md:gap-10">
            {/* Contact Info */}
            <div className="grid grid-cols-2 gap-3 md:block md:space-y-6">
              <h2 className="col-span-2 mb-1 text-xl font-bold text-foreground md:mb-6 md:text-2xl">{text.reach}</h2>
              {[
                { icon: MapPin, title: text.address, value: "Kalwakurthy, Telangana", href: GOOGLE_BUSINESS_URL, external: true },
                { icon: Phone, title: text.call, value: "+91-9885291682", href: "tel:+919885291682" },
                { icon: Mail, title: "Email", value: "info@annapurnaagroindustries.com", href: "mailto:info@annapurnaagroindustries.com" },
                { icon: Clock, title: text.hours, value: text.hoursValue, href: undefined },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ x: 4 }}
                  className="flex min-w-0 flex-col items-start gap-2 rounded-xl border border-border bg-card p-3 md:flex-row md:gap-4 md:p-4"
                >
                  <div className="rounded-lg bg-primary/10 p-2 md:p-3">
                    <item.icon className="h-4 w-4 text-primary md:h-5 md:w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-foreground md:text-base">{item.title}</h3>
                    {item.href ? (
                      <a href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noopener noreferrer" : undefined} className="break-words text-xs text-primary hover:underline md:text-sm">{item.value}</a>
                    ) : (
                      <p className="text-xs text-muted-foreground md:text-sm">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* WhatsApp */}
              <a
                href="https://wa.me/919885291682"
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 p-3 transition-colors hover:bg-green-500/20 md:p-4"
              >
                <div className="p-3 bg-green-500 rounded-lg">
                  <WhatsAppIcon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{text.chat}</h3>
                  <p className="text-sm text-muted-foreground">{text.quick}</p>
                </div>
              </a>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="mb-4 text-xl font-bold text-foreground md:mb-6 md:text-2xl">{text.send}</h2>
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3 md:block md:space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">{text.name}</label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={text.namePlaceholder}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Email</label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div className="col-span-2 md:col-span-1">
                  <label className="text-sm font-medium text-foreground mb-1 block">{text.mobile}</label>
                  <Input
                    type="tel"
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
                <div className="col-span-2 md:col-span-1">
                  <label className="text-sm font-medium text-foreground mb-1 block">{text.message}</label>
                  <Textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={text.messagePlaceholder}
                    rows={4}
                    required
                  />
                </div>
                <Button type="submit" className="col-span-2 w-full md:col-span-1" disabled={loading}>
                  <Send className="h-4 w-4 mr-2" />
                  {loading ? text.sending : text.submit}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="border-t border-border bg-card py-5 md:py-8">
        <div className="container mb-4 flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:mb-6 md:gap-4">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">Our Location</p>
              <h2 className="mt-1 text-xl font-bold text-foreground">Annapurna Agri Tools</h2>
              <p className="mt-1 text-sm text-muted-foreground">Vidya Nagar, Kalwakurthy, Telangana, India</p>
            </div>
          </div>
          <a
            href={GOOGLE_BUSINESS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <MapPin className="h-4 w-4" /> Open in Google Maps
          </a>
        </div>
        <iframe
          src="https://www.google.com/maps?q=Annapurna%20Agri%20Tools%2C%2016.6697572%2C78.4924993&z=17&output=embed"
          width="100%"
          height="380"
          className="h-[250px] md:h-[380px]"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Annapurna Agro Industries Location"
        />
      </section>
    </main>
  );
};

export default Contact;
