import { motion } from "framer-motion";
import { CheckCircle, Award, Users, Wrench, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";

const About = () => {
  const { language, t } = useLanguage();
  const content = {
    en: { title: "About Annapurna Agro Industries", subtitle: "Empowering Farmers, Enhancing Agriculture!", intro: "Annapurna Agro Industries is an ISO-certified and government-approved manufacturer of tractor-mounted sprayers and other highly beneficial agricultural equipment.", details: "For more details, please contact:", mission: "Our Mission", missions: ["Deliver farming equipment that meets international quality standards.", "Help farmers achieve higher yields with less effort.", "Bring innovative and cost-effective solutions to the farming community."], why: "Why Choose Us?", reasons: ["High-quality farming tools", "Durable, long-lasting products", "Advanced technology and innovation", "Affordable pricing", "Excellent customer support"], expertise: "Our Expertise", expertiseText: "We manufacture a wide range of agricultural equipment, including:", quote: "When Farmers Grow, the Nation Grows.", closing: "Our engineers design practical products that help farmers reduce labour costs and improve productivity.", join: "Join us in transforming Indian agriculture through innovation and technology!" },
    te: { title: "అన్నపూర్ణ అగ్రో ఇండస్ట్రీస్ గురించి", subtitle: "రైతులకు శక్తి, వ్యవసాయానికి అభివృద్ధి!", intro: "అన్నపూర్ణ అగ్రో ఇండస్ట్రీస్ ట్రాక్టర్ మౌంటెడ్ స్ప్రేయర్లు మరియు రైతులకు ఉపయోగకరమైన ఇతర వ్యవసాయ పరికరాలను తయారు చేసే ISO ధృవీకృత, ప్రభుత్వ ఆమోదిత సంస్థ.", details: "మరిన్ని వివరాలకు సంప్రదించండి:", mission: "మా లక్ష్యం", missions: ["అంతర్జాతీయ నాణ్యత ప్రమాణాలకు అనుగుణమైన పరికరాలను అందించడం.", "తక్కువ శ్రమతో అధిక దిగుబడి సాధించేందుకు రైతులకు సహాయం చేయడం.", "తక్కువ ఖర్చుతో వినూత్న పరిష్కారాలను రైతులకు అందించడం."], why: "మమ్మల్ని ఎందుకు ఎంచుకోవాలి?", reasons: ["అత్యుత్తమ నాణ్యత పరికరాలు", "మన్నికైన ఉత్పత్తులు", "ఆధునిక సాంకేతికత", "అందుబాటు ధరలు", "మెరుగైన కస్టమర్ సహాయం"], expertise: "మా నైపుణ్యం", expertiseText: "మేము వివిధ రకాల వ్యవసాయ పరికరాలను తయారు చేస్తాము:", quote: "రైతు ఎదిగితే దేశం ఎదుగుతుంది.", closing: "రైతుల కూలి ఖర్చు తగ్గించి ఉత్పాదకత పెంచే ఆచరణాత్మక ఉత్పత్తులను మా ఇంజనీర్లు రూపొందిస్తారు.", join: "నవీనత మరియు సాంకేతికతతో భారతీయ వ్యవసాయ భవిష్యత్తును మార్చడంలో మాతో చేరండి!" },
    hi: { title: "अन्नपूर्णा एग्रो इंडस्ट्रीज के बारे में", subtitle: "किसानों को सशक्त बनाना, कृषि को बेहतर बनाना!", intro: "अन्नपूर्णा एग्रो इंडस्ट्रीज ट्रैक्टर-माउंटेड स्प्रेयर और किसानों के लिए उपयोगी कृषि उपकरण बनाने वाली ISO प्रमाणित और सरकार द्वारा अनुमोदित कंपनी है।", details: "अधिक जानकारी के लिए संपर्क करें:", mission: "हमारा उद्देश्य", missions: ["अंतरराष्ट्रीय गुणवत्ता मानकों वाले कृषि उपकरण देना।", "कम मेहनत में अधिक उपज पाने में किसानों की सहायता करना।", "कृषि समुदाय को किफायती और नवीन समाधान देना।"], why: "हमें क्यों चुनें?", reasons: ["उच्च गुणवत्ता वाले कृषि उपकरण", "मजबूत और टिकाऊ उत्पाद", "आधुनिक तकनीक और नवाचार", "किफायती कीमतें", "उत्कृष्ट ग्राहक सहायता"], expertise: "हमारी विशेषज्ञता", expertiseText: "हम अनेक प्रकार के कृषि उपकरण बनाते हैं:", quote: "किसान बढ़ेगा तो देश बढ़ेगा।", closing: "हमारे इंजीनियर किसानों की श्रम लागत घटाने और उत्पादकता बढ़ाने वाले उपयोगी उत्पाद बनाते हैं।", join: "नवाचार और तकनीक से भारतीय कृषि का भविष्य बदलने में हमारे साथ जुड़ें!" },
    kn: { title: "ಅನ್ನಪೂರ್ಣ ಅಗ್ರೋ ಇಂಡಸ್ಟ್ರೀಸ್ ಬಗ್ಗೆ", subtitle: "ರೈತರ ಸಬಲೀಕರಣ, ಕೃಷಿಯ ಅಭಿವೃದ್ಧಿ!", intro: "ಅನ್ನಪೂರ್ಣ ಅಗ್ರೋ ಇಂಡಸ್ಟ್ರೀಸ್ ಟ್ರಾಕ್ಟರ್ ಮೌಂಟೆಡ್ ಸ್ಪ್ರೇಯರ್‌ಗಳು ಮತ್ತು ರೈತರಿಗೆ ಉಪಯುಕ್ತ ಕೃಷಿ ಉಪಕರಣಗಳನ್ನು ತಯಾರಿಸುವ ISO ಪ್ರಮಾಣಿತ, ಸರ್ಕಾರದ ಅನುಮೋದಿತ ಸಂಸ್ಥೆ.", details: "ಹೆಚ್ಚಿನ ವಿವರಗಳಿಗೆ ಸಂಪರ್ಕಿಸಿ:", mission: "ನಮ್ಮ ಗುರಿ", missions: ["ಅಂತರರಾಷ್ಟ್ರೀಯ ಗುಣಮಟ್ಟದ ಕೃಷಿ ಉಪಕರಣಗಳನ್ನು ಒದಗಿಸುವುದು.", "ಕಡಿಮೆ ಶ್ರಮದಲ್ಲಿ ಹೆಚ್ಚಿನ ಇಳುವರಿ ಪಡೆಯಲು ರೈತರಿಗೆ ಸಹಾಯ ಮಾಡುವುದು.", "ರೈತ ಸಮುದಾಯಕ್ಕೆ ಕೈಗೆಟುಕುವ ನವೀನ ಪರಿಹಾರಗಳನ್ನು ನೀಡುವುದು."], why: "ನಮ್ಮನ್ನೇ ಏಕೆ ಆಯ್ಕೆ ಮಾಡಬೇಕು?", reasons: ["ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಕೃಷಿ ಉಪಕರಣಗಳು", "ಬಾಳಿಕೆಯ ಉತ್ಪನ್ನಗಳು", "ಆಧುನಿಕ ತಂತ್ರಜ್ಞಾನ", "ಕೈಗೆಟುಕುವ ಬೆಲೆ", "ಅತ್ಯುತ್ತಮ ಗ್ರಾಹಕ ಬೆಂಬಲ"], expertise: "ನಮ್ಮ ಪರಿಣತಿ", expertiseText: "ನಾವು ವಿವಿಧ ಕೃಷಿ ಉಪಕರಣಗಳನ್ನು ತಯಾರಿಸುತ್ತೇವೆ:", quote: "ರೈತ ಬೆಳೆದರೆ ದೇಶ ಬೆಳೆಯುತ್ತದೆ.", closing: "ರೈತರ ಕಾರ್ಮಿಕ ವೆಚ್ಚ ಕಡಿಮೆ ಮಾಡಿ ಉತ್ಪಾದಕತೆ ಹೆಚ್ಚಿಸುವ ಪ್ರಾಯೋಗಿಕ ಉತ್ಪನ್ನಗಳನ್ನು ನಮ್ಮ ಎಂಜಿನಿಯರ್‌ಗಳು ವಿನ್ಯಾಸಗೊಳಿಸುತ್ತಾರೆ.", join: "ನವೀನತೆ ಮತ್ತು ತಂತ್ರಜ್ಞಾನದೊಂದಿಗೆ ಭಾರತೀಯ ಕೃಷಿಯ ಭವಿಷ್ಯ ಬದಲಿಸಲು ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ!" },
  }[language];
  return (
    <main className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-card border-b border-border">
        <div className="container py-3 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">{t("nav.home")}</Link> / <span className="text-foreground font-medium">{t("nav.about")}</span>
        </div>
      </div>

      {/* Hero */}
      <section
        className="relative text-primary-foreground py-16"
        style={{
          backgroundImage: "url('https://www.annapurnaagroindustries.com/wp-content/uploads/2025/04/4-10.jpg')",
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
            {content.title}
          </motion.h1>
          <p className="text-lg opacity-80 max-w-2xl mx-auto">
            {content.subtitle}
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {content.intro}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              {content.details} <a href="tel:+919885291682" className="text-primary font-semibold">9885291682</a>
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 bg-card">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold text-foreground mb-6">{content.mission}</h2>
          <ul className="space-y-4">
            {content.missions.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold text-foreground mb-6">{content.why}</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {content.reasons.map((item) => (
              <motion.div
                key={item}
                whileHover={{ y: -2 }}
                className="flex items-center gap-3 p-4 bg-card border border-border rounded-xl"
              >
                <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                <span className="text-sm font-medium text-foreground">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Expertise */}
      <section className="py-12 bg-card">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold text-foreground mb-6">{content.expertise}</h2>
          <p className="text-muted-foreground mb-6">{content.expertiseText}</p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {[t("category.Chaff Cutter"), t("category.Weeder"), t("category.Seed Drilling Equipment"), t("category.Rotovators"), t("category.Thresher"), t("category.Harvester Attachments")].map((item) => (
              <div key={item} className="flex items-center gap-2 p-3 bg-background border border-border rounded-lg">
                <Wrench className="h-4 w-4 text-primary shrink-0" />
                <span className="text-sm text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: "40+", label: t("home.productsStat"), icon: Wrench },
              { num: "1000+", label: t("home.farmersStat"), icon: Users },
              { num: "ISO", label: language === "te" ? "ధృవీకరణ" : language === "hi" ? "प्रमाणित" : language === "kn" ? "ಪ್ರಮಾಣಿತ" : "Certified", icon: Award },
              { num: "1", label: t("home.warrantyStat"), icon: CheckCircle },
            ].map((stat) => (
              <motion.div key={stat.label} whileHover={{ scale: 1.05 }}>
                <stat.icon className="h-8 w-8 mx-auto mb-2 text-secondary" />
                <p className="text-2xl font-bold text-secondary">{stat.num}</p>
                <p className="text-sm opacity-70">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-12">
        <div className="container max-w-2xl text-center">
          <blockquote className="text-xl md:text-2xl font-bold text-foreground italic mb-4">
            "{content.quote}"
          </blockquote>
          <p className="text-muted-foreground">
            {content.closing}
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            {content.join}
          </p>
        </div>
      </section>
    </main>
  );
};

export default About;
