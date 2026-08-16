import { useState } from "react";
import { ArrowRight, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/context/LanguageContext";

const GOOGLE_BUSINESS_URL = "https://www.google.com/maps/place/Annapurna+Agri+Tools/@16.6697572,78.4924993,17z/data=!3m1!4b1!4m6!3m5!1s0x3bca5d822908f013:0x3bc76ebe6a602518!8m2!3d16.6697572!4d78.4924993!16s%2Fg%2F11h8ft_m7q";

const Contact = () => {
  const { toast } = useToast();
  const { language } = useLanguage();
  const text = {
    en: { subtitle: "Get in touch with us", reach: "Reach out to us", address: "Address", call: "Call us at", hours: "Business hours", hoursValue: "Mon - Sat: 10:00 AM - 8:00 PM", chat: "Chat on WhatsApp", quick: "Quick response guaranteed", send: "Send us a message", name: "Name", namePlaceholder: "Your full name", mobile: "Mobile", message: "Your message", messagePlaceholder: "How can we help you?", submit: "Submit form", sending: "Sending...", sent: "Message sent!", reply: "We'll get back to you soon." },
    te: { subtitle: "మాతో సంప్రదించండి", reach: "మమ్మల్ని సంప్రదించండి", address: "చిరునామా", call: "కాల్ చేయండి", hours: "పని సమయాలు", hoursValue: "సోమ - శని: ఉదయం 10 - రాత్రి 8", chat: "వాట్సాప్‌లో చాట్ చేయండి", quick: "త్వరిత స్పందన అందుబాటులో ఉంది", send: "మాకు సందేశం పంపండి", name: "పేరు", namePlaceholder: "మీ పూర్తి పేరు", mobile: "మొబైల్", message: "మీ సందేశం", messagePlaceholder: "మేము మీకు ఎలా సహాయం చేయగలం?", submit: "సమర్పించండి", sending: "పంపుతోంది...", sent: "సందేశం పంపబడింది!", reply: "త్వరలో మిమ్మల్ని సంప్రదిస్తాము." },
    hi: { subtitle: "हमसे संपर्क करें", reach: "संपर्क विवरण", address: "पता", call: "हमें कॉल करें", hours: "कार्य समय", hoursValue: "सोम - शनि: सुबह 10 - रात 8", chat: "व्हाट्सऐप पर चैट करें", quick: "त्वरित उत्तर उपलब्ध", send: "हमें संदेश भेजें", name: "नाम", namePlaceholder: "आपका पूरा नाम", mobile: "मोबाइल", message: "आपका संदेश", messagePlaceholder: "हम आपकी कैसे सहायता कर सकते हैं?", submit: "फॉर्म भेजें", sending: "भेजा जा रहा है...", sent: "संदेश भेज दिया गया!", reply: "हम जल्द आपसे संपर्क करेंगे।" },
    kn: { subtitle: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ", reach: "ಸಂಪರ್ಕ ವಿವರಗಳು", address: "ವಿಳಾಸ", call: "ನಮಗೆ ಕರೆ ಮಾಡಿ", hours: "ವ್ಯವಹಾರ ಸಮಯ", hoursValue: "ಸೋಮ - ಶನಿ: ಬೆಳಿಗ್ಗೆ 10 - ರಾತ್ರಿ 8", chat: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ", quick: "ತ್ವರಿತ ಪ್ರತಿಕ್ರಿಯೆ ಲಭ್ಯ", send: "ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ", name: "ಹೆಸರು", namePlaceholder: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು", mobile: "ಮೊಬೈಲ್", message: "ನಿಮ್ಮ ಸಂದೇಶ", messagePlaceholder: "ನಾವು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?", submit: "ಫಾರ್ಮ್ ಸಲ್ಲಿಸಿ", sending: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...", sent: "ಸಂದೇಶ ಕಳುಹಿಸಲಾಗಿದೆ!", reply: "ನಾವು ಶೀಘ್ರದಲ್ಲೇ ಸಂಪರ್ಕಿಸುತ್ತೇವೆ." },
  }[language];
  const [form, setForm] = useState({ name: "", email: "", mobile: "", message: "" });
  const [loading, setLoading] = useState(false);
  const heroTitle = language === "en" ? "We're here to help you" : text.reach;
  const heroCopy = language === "en"
    ? "Need product guidance, current availability or delivery support? Speak directly with our team."
    : text.subtitle;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast({ title: text.sent, description: text.reply });
      setForm({ name: "", email: "", mobile: "", message: "" });
      setLoading(false);
    }, 1000);
  };

  const contactRows = [
    { icon: MapPin, label: text.address, value: "Vidya Nagar, Kalwakurthy, Telangana, India", href: GOOGLE_BUSINESS_URL, external: true },
    { icon: Phone, label: text.call, value: "+91-9885291682", href: "tel:+919885291682" },
    { icon: Mail, label: "Email", value: "info@annapurnaagroindustries.com", href: "mailto:info@annapurnaagroindustries.com" },
    { icon: Clock, label: text.hours, value: text.hoursValue },
  ];

  return (
    <main className="min-h-screen bg-[#fffdf8] pb-5 text-[#173c2b] md:pb-12">
      <section className="container mx-auto max-w-[1180px] px-4 py-5 sm:px-6 md:py-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0b8a4b]">{text.subtitle}</p>
            <h1 className="mt-2.5 max-w-xl text-[28px] font-bold leading-[1.12] tracking-[-0.035em] text-[#0a3d2a] sm:text-4xl lg:text-[48px]">
              {heroTitle}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#657069] sm:text-base sm:leading-7">{heroCopy}</p>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
              <a href="tel:+919885291682" className="flex min-h-[64px] items-center gap-2.5 rounded-xl bg-[#075e3c] px-3 text-white transition hover:bg-[#064d32] sm:min-h-[88px] sm:px-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#075e3c] sm:h-12 sm:w-12"><Phone className="h-[18px] w-[18px] sm:h-6 sm:w-6" /></span>
                <span className="min-w-0"><strong className="block text-sm sm:text-base">Call Us</strong><small className="mt-0.5 block truncate text-[11px] text-white/80 sm:text-sm">+91-9885291682</small></span>
              </a>
              <a href="https://wa.me/919885291682" target="_blank" rel="noopener noreferrer" className="flex min-h-[64px] items-center gap-2.5 rounded-xl bg-[#18a857] px-3 text-white transition hover:bg-[#148e4a] sm:min-h-[88px] sm:px-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#18a857] sm:h-12 sm:w-12"><WhatsAppIcon className="h-[18px] w-[18px] sm:h-6 sm:w-6" /></span>
                <span><strong className="block text-sm sm:text-base">WhatsApp</strong><small className="mt-0.5 block text-[11px] text-white/80 sm:text-sm">{text.quick}</small></span>
              </a>
            </div>

            <div className="mt-7">
              <h2 className="text-xl font-bold tracking-[-0.02em] text-[#123d2c] sm:text-2xl">Contact details</h2>
              <div className="mt-3 divide-y divide-[#dfe4df] border-y border-[#dfe4df]">
                {contactRows.map((item) => (
                  <div key={item.label} className="flex items-center gap-3 py-3 sm:gap-4 sm:py-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e9f3ed] text-[#0b7043] sm:h-10 sm:w-10"><item.icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" /></span>
                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold text-[#657069]">{item.label}</span>
                      {item.href ? <a href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noopener noreferrer" : undefined} className="mt-0.5 block break-words text-sm font-medium text-[#173c2b] hover:text-[#0b7043]">{item.value}</a> : <p className="mt-0.5 text-sm font-medium text-[#173c2b]">{item.value}</p>}
                    </div>
                    {item.href && <ArrowRight className="h-4 w-4 shrink-0 text-[#7b8b82]" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:pt-3">
            <div className="border-t border-[#dfe4df] pt-8 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
              <h2 className="text-2xl font-bold tracking-[-0.025em] text-[#123d2c]">{text.send}</h2>
              <p className="mt-2 text-sm leading-6 text-[#6b746f]">Share your requirement and our team will contact you shortly.</p>
              <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-2 gap-x-3 gap-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#274c3a]">{text.name}</label>
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={text.namePlaceholder} required className="h-12 rounded-lg border-[#d8ddd9] bg-white shadow-none focus-visible:ring-[#0b7043]" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#274c3a]">Email</label>
                  <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" required className="h-12 rounded-lg border-[#d8ddd9] bg-white shadow-none focus-visible:ring-[#0b7043]" />
                </div>
                <div className="col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-[#274c3a]">{text.mobile}</label>
                  <Input type="tel" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} placeholder="+91 XXXXX XXXXX" required className="h-12 rounded-lg border-[#d8ddd9] bg-white shadow-none focus-visible:ring-[#0b7043]" />
                </div>
                <div className="col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-[#274c3a]">{text.message}</label>
                  <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={text.messagePlaceholder} rows={4} required className="min-h-28 resize-none rounded-lg border-[#d8ddd9] bg-white shadow-none focus-visible:ring-[#0b7043]" />
                </div>
                <Button type="submit" className="col-span-2 h-12 rounded-lg bg-[#f7b900] font-bold text-[#153b29] shadow-none hover:bg-[#e7ad00]" disabled={loading}>
                  <Send className="mr-2 h-4 w-4" />{loading ? text.sending : text.submit}
                </Button>
              </form>

              <div className="mt-8 border-t border-[#dfe4df] pt-6">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div><p className="text-xs font-bold uppercase tracking-[0.17em] text-[#0b8a4b]">Our Location</p><h2 className="mt-1 text-lg font-bold text-[#123d2c]">Annapurna Agri Tools</h2><p className="mt-1 text-xs leading-5 text-[#68736c]">Vidya Nagar, Kalwakurthy, Telangana, India</p></div>
                  <a href={GOOGLE_BUSINESS_URL} target="_blank" rel="noopener noreferrer" className="shrink-0 text-xs font-bold text-[#0b7043] hover:underline">Open Maps</a>
                </div>
                <iframe src="https://www.google.com/maps?q=Annapurna%20Agri%20Tools%2C%2016.6697572%2C78.4924993&z=17&output=embed" width="100%" height="220" className="h-[200px] rounded-xl border border-[#dfe4df] sm:h-[240px]" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Annapurna Agri Tools Location" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
