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
      <div className="bg-card border-b border-border">
        <div className="container py-3 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">{t("nav.home")}</Link> / <span className="text-foreground font-medium">{t("nav.contact")}</span>
        </div>
      </div>

      {/* Hero */}
      <section
        className="relative text-primary-foreground py-16"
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

      <section className="py-12">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">{text.reach}</h2>
              {[
                { icon: MapPin, title: text.address, value: "Kalwakurthy, Telangana", href: undefined },
                { icon: Phone, title: text.call, value: "+91-9885291682", href: "tel:+919885291682" },
                { icon: Mail, title: "Email", value: "info@annapurnaagroindustries.com", href: "mailto:info@annapurnaagroindustries.com" },
                { icon: Clock, title: text.hours, value: text.hoursValue, href: undefined },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-4 p-4 bg-card border border-border rounded-xl"
                >
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    {item.href ? (
                      <a href={item.href} className="text-sm text-primary hover:underline">{item.value}</a>
                    ) : (
                      <p className="text-sm text-muted-foreground">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* WhatsApp */}
              <a
                href="https://wa.me/919885291682"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-xl hover:bg-green-500/20 transition-colors"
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
              <h2 className="text-2xl font-bold text-foreground mb-6">{text.send}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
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
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">{text.mobile}</label>
                  <Input
                    type="tel"
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">{text.message}</label>
                  <Textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={text.messagePlaceholder}
                    rows={4}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  <Send className="h-4 w-4 mr-2" />
                  {loading ? text.sending : text.submit}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-0">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30548.70!2d78.49!3d16.67!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc99ebb5e12ecbd%3A0x1a0f16ccd27b50ff!2sKalwakurthy%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          width="100%"
          height="350"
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
