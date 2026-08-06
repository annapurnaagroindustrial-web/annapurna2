import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type SiteLanguage = "en" | "te" | "hi" | "kn";

export const languageOptions: { code: SiteLanguage; label: string; shortLabel: string }[] = [
  { code: "en", label: "English", shortLabel: "EN" },
  { code: "te", label: "తెలుగు", shortLabel: "తె" },
  { code: "hi", label: "हिन्दी", shortLabel: "हि" },
  { code: "kn", label: "ಕನ್ನಡ", shortLabel: "ಕ" },
];

const translations: Record<SiteLanguage, Record<string, string>> = {
  en: {
    "nav.home": "Home", "nav.shop": "Shop", "nav.about": "About Us", "nav.services": "Services", "nav.subsidy": "Subsidy Info", "nav.contact": "Contact Us", "nav.blog": "Blog",
    "header.call": "Call or WhatsApp", "header.govt": "Government Subsidy Available", "header.delivery": "Door Step Service", "header.warranty": "1 Year Warranty", "header.search": "Search products...", "header.explore": "Explore our farm equipment", "header.shopAll": "Shop All Products", "header.language": "Language",
    "hero.eyebrow": "Welcome to Annapurna Agro Industries", "hero.lead": "Innovating Agriculture", "hero.rest": "for a Better Tomorrow", "hero.description": "Discover premium farming equipment built for performance, durability and higher productivity.", "hero.shop": "Shop Equipment", "hero.expert": "Talk to an Expert",
    "home.categories": "Shop by Category", "home.categoriesText": "Find the right equipment for your farm", "home.trending": "Trending Products", "home.favourites": "Farmer favourites", "home.trendingText": "Popular, field-tested equipment chosen by farmers this season.", "home.viewAll": "View all products", "home.quality": "Quality checked · Expert support · 1 year warranty", "home.allProducts": "All Products",
    "home.aboutTitle": "About Annapurna Agro Industries", "home.aboutText": "An ISO-certified and government-approved manufacturer of tractor-mounted sprayers and dependable agricultural equipment.", "home.aboutText2": "Our engineers design practical machinery that helps farmers reduce labour costs and improve productivity.", "home.productsStat": "Products", "home.farmersStat": "Happy Farmers", "home.categoriesStat": "Categories", "home.warrantyStat": "Warranty",
    "category.Rotovators": "Rotavators", "category.Sprayer": "Sprayers", "category.Ploughs": "Ploughs", "category.Baling Machines": "Balers", "category.Wheels": "Wheels", "category.Cultivator": "Cultivators", "category.Chaff Cutter": "Chaff Cutters", "category.Harvester Attachments": "Harvester Attachments", "category.Seed Drilling Equipment": "Seed Drills", "category.Construction Materials": "Construction Equipment", "category.Thresher": "Thresher", "category.Weeder": "Weeder", "category.All": "All",
    "shop.badge": "Built for Indian farming", "shop.title": "Farm equipment that works as hard as you do", "shop.description": "Explore durable, field-ready machinery with expert guidance, doorstep service and dependable after-sales support.", "shop.quality": "Quality checked", "shop.delivery": "Doorstep service", "shop.trusted": "Farmer trusted", "shop.search": "Search sprayers, ploughs, cultivators...", "shop.categories": "Categories", "shop.allCategories": "All categories", "shop.collection": "Equipment collection", "shop.allProducts": "All products", "shop.products": "products", "shop.noProducts": "No products found", "shop.tryAgain": "Try another search or category.", "shop.clear": "Clear Filters",
    "product.whatsapp": "WhatsApp", "product.testimonials": "Farmer Experiences", "product.testimonialText": "Real feedback from farmers using this equipment", "product.related": "Related Products", "product.features": "Key Features", "product.enquire": "Enquire on WhatsApp",
    "footer.quick": "Quick Links", "footer.services": "Our Services", "footer.contact": "Contact Us", "footer.description": "Manufacturing dependable agricultural equipment that helps farmers save labour, time and operating costs.", "footer.rights": "All rights reserved.", "footer.developed": "Developed by",
  },
  te: {
    "nav.home": "హోమ్", "nav.shop": "ఉత్పత్తులు", "nav.about": "మా గురించి", "nav.services": "సేవలు", "nav.subsidy": "సబ్సిడీ సమాచారం", "nav.contact": "సంప్రదించండి", "nav.blog": "బ్లాగ్",
    "header.call": "కాల్ లేదా వాట్సాప్", "header.govt": "ప్రభుత్వ సబ్సిడీ అందుబాటులో ఉంది", "header.delivery": "ఇంటి వద్ద సేవ", "header.warranty": "1 సంవత్సరం వారంటీ", "header.search": "ఉత్పత్తులను వెతకండి...", "header.explore": "వ్యవసాయ పరికరాలను చూడండి", "header.shopAll": "అన్ని ఉత్పత్తులు", "header.language": "భాష",
    "hero.eyebrow": "అన్నపూర్ణ అగ్రో ఇండస్ట్రీస్‌కు స్వాగతం", "hero.lead": "వ్యవసాయంలో నూతన ఆవిష్కరణలు", "hero.rest": "మెరుగైన రేపటి కోసం", "hero.description": "మెరుగైన పనితీరు, మన్నిక మరియు అధిక దిగుబడి కోసం తయారైన నాణ్యమైన వ్యవసాయ పరికరాలను చూడండి.", "hero.shop": "పరికరాలను చూడండి", "hero.expert": "నిపుణుడితో మాట్లాడండి",
    "home.categories": "వర్గాల వారీగా కొనండి", "home.categoriesText": "మీ పొలానికి సరైన పరికరాన్ని ఎంచుకోండి", "home.trending": "ప్రసిద్ధ ఉత్పత్తులు", "home.favourites": "రైతుల ఇష్టమైనవి", "home.trendingText": "ఈ సీజన్‌లో రైతులు ఎక్కువగా ఎంచుకున్న, పొలంలో పరీక్షించిన పరికరాలు.", "home.viewAll": "అన్ని ఉత్పత్తులు", "home.quality": "నాణ్యత తనిఖీ · నిపుణుల సహాయం · 1 సంవత్సరం వారంటీ", "home.allProducts": "అన్ని ఉత్పత్తులు",
    "home.aboutTitle": "అన్నపూర్ణ అగ్రో ఇండస్ట్రీస్ గురించి", "home.aboutText": "ట్రాక్టర్ మౌంటెడ్ స్ప్రేయర్లు మరియు నమ్మకమైన వ్యవసాయ పరికరాలను తయారు చేసే ISO ధృవీకృత, ప్రభుత్వ ఆమోదిత సంస్థ.", "home.aboutText2": "రైతుల కూలి ఖర్చును తగ్గించి ఉత్పాదకతను పెంచే ఆచరణాత్మక యంత్రాలను మా ఇంజనీర్లు రూపొందిస్తారు.", "home.productsStat": "ఉత్పత్తులు", "home.farmersStat": "సంతోషకరమైన రైతులు", "home.categoriesStat": "వర్గాలు", "home.warrantyStat": "వారంటీ",
    "category.Rotovators": "రోటవేటర్లు", "category.Sprayer": "స్ప్రేయర్లు", "category.Ploughs": "నాగళ్లు", "category.Baling Machines": "బేలర్లు", "category.Wheels": "చక్రాలు", "category.Cultivator": "కల్టివేటర్లు", "category.Chaff Cutter": "చాఫ్ కట్టర్లు", "category.Harvester Attachments": "హార్వెస్టర్ పరికరాలు", "category.Seed Drilling Equipment": "సీడ్ డ్రిల్లులు", "category.Construction Materials": "నిర్మాణ పరికరాలు", "category.Thresher": "త్రెషర్", "category.Weeder": "వీడర్", "category.All": "అన్నీ",
    "shop.badge": "భారతీయ వ్యవసాయం కోసం", "shop.title": "మీతో సమానంగా కష్టపడే వ్యవసాయ పరికరాలు", "shop.description": "నిపుణుల మార్గదర్శకత్వం, ఇంటి వద్ద సేవ మరియు అమ్మకాల తర్వాత సహాయంతో మన్నికైన యంత్రాలను ఎంచుకోండి.", "shop.quality": "నాణ్యత తనిఖీ", "shop.delivery": "ఇంటి వద్ద సేవ", "shop.trusted": "రైతుల నమ్మకం", "shop.search": "స్ప్రేయర్లు, నాగళ్లు, కల్టివేటర్లు వెతకండి...", "shop.categories": "వర్గాలు", "shop.allCategories": "అన్ని వర్గాలు", "shop.collection": "పరికరాల సేకరణ", "shop.allProducts": "అన్ని ఉత్పత్తులు", "shop.products": "ఉత్పత్తులు", "shop.noProducts": "ఉత్పత్తులు దొరకలేదు", "shop.tryAgain": "మరొక పదం లేదా వర్గంతో వెతకండి.", "shop.clear": "ఫిల్టర్లు తొలగించండి",
    "product.whatsapp": "వాట్సాప్", "product.testimonials": "రైతుల అనుభవాలు", "product.testimonialText": "ఈ పరికరాన్ని ఉపయోగిస్తున్న రైతుల నిజమైన అభిప్రాయాలు", "product.related": "సంబంధిత ఉత్పత్తులు", "product.features": "ముఖ్య లక్షణాలు", "product.enquire": "వాట్సాప్‌లో వివరాలు అడగండి",
    "footer.quick": "త్వరిత లింకులు", "footer.services": "మా సేవలు", "footer.contact": "సంప్రదించండి", "footer.description": "రైతులకు శ్రమ, సమయం మరియు ఖర్చు ఆదా చేసే నమ్మకమైన వ్యవసాయ పరికరాల తయారీ.", "footer.rights": "అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి.", "footer.developed": "అభివృద్ధి చేసిన వారు",
  },
  hi: {
    "nav.home": "होम", "nav.shop": "उत्पाद", "nav.about": "हमारे बारे में", "nav.services": "सेवाएं", "nav.subsidy": "सब्सिडी जानकारी", "nav.contact": "संपर्क करें", "nav.blog": "ब्लॉग",
    "header.call": "कॉल या व्हाट्सऐप", "header.govt": "सरकारी सब्सिडी उपलब्ध", "header.delivery": "घर तक सेवा", "header.warranty": "1 वर्ष की वारंटी", "header.search": "उत्पाद खोजें...", "header.explore": "कृषि उपकरण देखें", "header.shopAll": "सभी उत्पाद", "header.language": "भाषा",
    "hero.eyebrow": "अन्नपूर्णा एग्रो इंडस्ट्रीज में आपका स्वागत है", "hero.lead": "कृषि में नवाचार", "hero.rest": "बेहतर कल के लिए", "hero.description": "बेहतर प्रदर्शन, मजबूती और अधिक उत्पादकता के लिए बने प्रीमियम कृषि उपकरण देखें।", "hero.shop": "उपकरण देखें", "hero.expert": "विशेषज्ञ से बात करें",
    "home.categories": "श्रेणी के अनुसार खरीदें", "home.categoriesText": "अपने खेत के लिए सही उपकरण चुनें", "home.trending": "लोकप्रिय उत्पाद", "home.favourites": "किसानों की पसंद", "home.trendingText": "इस मौसम में किसानों द्वारा चुने गए, खेत में परखे हुए उपकरण।", "home.viewAll": "सभी उत्पाद देखें", "home.quality": "गुणवत्ता जांच · विशेषज्ञ सहायता · 1 वर्ष वारंटी", "home.allProducts": "सभी उत्पाद",
    "home.aboutTitle": "अन्नपूर्णा एग्रो इंडस्ट्रीज के बारे में", "home.aboutText": "ट्रैक्टर-माउंटेड स्प्रेयर और भरोसेमंद कृषि उपकरण बनाने वाली ISO प्रमाणित और सरकार द्वारा अनुमोदित कंपनी।", "home.aboutText2": "हमारे इंजीनियर ऐसी उपयोगी मशीनें बनाते हैं जो किसानों की श्रम लागत घटाकर उत्पादकता बढ़ाती हैं।", "home.productsStat": "उत्पाद", "home.farmersStat": "खुश किसान", "home.categoriesStat": "श्रेणियां", "home.warrantyStat": "वारंटी",
    "category.Rotovators": "रोटावेटर", "category.Sprayer": "स्प्रेयर", "category.Ploughs": "हल", "category.Baling Machines": "बेलर", "category.Wheels": "पहिए", "category.Cultivator": "कल्टीवेटर", "category.Chaff Cutter": "चारा कटर", "category.Harvester Attachments": "हार्वेस्टर उपकरण", "category.Seed Drilling Equipment": "सीड ड्रिल", "category.Construction Materials": "निर्माण उपकरण", "category.Thresher": "थ्रेशर", "category.Weeder": "वीडर", "category.All": "सभी",
    "shop.badge": "भारतीय खेती के लिए निर्मित", "shop.title": "आपके जितनी मेहनत करने वाले कृषि उपकरण", "shop.description": "विशेषज्ञ मार्गदर्शन, घर तक सेवा और भरोसेमंद बिक्री-पश्चात सहायता के साथ मजबूत मशीनें चुनें।", "shop.quality": "गुणवत्ता जांच", "shop.delivery": "घर तक सेवा", "shop.trusted": "किसानों का भरोसा", "shop.search": "स्प्रेयर, हल, कल्टीवेटर खोजें...", "shop.categories": "श्रेणियां", "shop.allCategories": "सभी श्रेणियां", "shop.collection": "उपकरण संग्रह", "shop.allProducts": "सभी उत्पाद", "shop.products": "उत्पाद", "shop.noProducts": "कोई उत्पाद नहीं मिला", "shop.tryAgain": "दूसरी खोज या श्रेणी आज़माएं।", "shop.clear": "फ़िल्टर हटाएं",
    "product.whatsapp": "व्हाट्सऐप", "product.testimonials": "किसानों के अनुभव", "product.testimonialText": "इस उपकरण का उपयोग करने वाले किसानों की वास्तविक प्रतिक्रिया", "product.related": "संबंधित उत्पाद", "product.features": "मुख्य विशेषताएं", "product.enquire": "व्हाट्सऐप पर पूछें",
    "footer.quick": "त्वरित लिंक", "footer.services": "हमारी सेवाएं", "footer.contact": "संपर्क करें", "footer.description": "किसानों का श्रम, समय और लागत बचाने वाले भरोसेमंद कृषि उपकरणों का निर्माण।", "footer.rights": "सर्वाधिकार सुरक्षित।", "footer.developed": "विकसित किया",
  },
  kn: {
    "nav.home": "ಮುಖಪುಟ", "nav.shop": "ಉತ್ಪನ್ನಗಳು", "nav.about": "ನಮ್ಮ ಬಗ್ಗೆ", "nav.services": "ಸೇವೆಗಳು", "nav.subsidy": "ಸಬ್ಸಿಡಿ ಮಾಹಿತಿ", "nav.contact": "ಸಂಪರ್ಕಿಸಿ", "nav.blog": "ಬ್ಲಾಗ್",
    "header.call": "ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್", "header.govt": "ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿ ಲಭ್ಯ", "header.delivery": "ಮನೆ ಬಾಗಿಲಿಗೆ ಸೇವೆ", "header.warranty": "1 ವರ್ಷದ ವಾರಂಟಿ", "header.search": "ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ...", "header.explore": "ಕೃಷಿ ಉಪಕರಣಗಳನ್ನು ನೋಡಿ", "header.shopAll": "ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು", "header.language": "ಭಾಷೆ",
    "hero.eyebrow": "ಅನ್ನಪೂರ್ಣ ಅಗ್ರೋ ಇಂಡಸ್ಟ್ರೀಸ್‌ಗೆ ಸ್ವಾಗತ", "hero.lead": "ಕೃಷಿಯಲ್ಲಿ ನವೀನತೆ", "hero.rest": "ಉತ್ತಮ ನಾಳೆಗಾಗಿ", "hero.description": "ಉತ್ತಮ ಕಾರ್ಯಕ್ಷಮತೆ, ಬಾಳಿಕೆ ಮತ್ತು ಹೆಚ್ಚಿನ ಉತ್ಪಾದಕತೆಗಾಗಿ ನಿರ್ಮಿಸಿದ ಗುಣಮಟ್ಟದ ಕೃಷಿ ಉಪಕರಣಗಳನ್ನು ನೋಡಿ.", "hero.shop": "ಉಪಕರಣಗಳನ್ನು ನೋಡಿ", "hero.expert": "ತಜ್ಞರೊಂದಿಗೆ ಮಾತನಾಡಿ",
    "home.categories": "ವರ್ಗದ ಪ್ರಕಾರ ಖರೀದಿಸಿ", "home.categoriesText": "ನಿಮ್ಮ ಜಮೀನಿಗೆ ಸರಿಯಾದ ಉಪಕರಣ ಆಯ್ಕೆಮಾಡಿ", "home.trending": "ಜನಪ್ರಿಯ ಉತ್ಪನ್ನಗಳು", "home.favourites": "ರೈತರ ಮೆಚ್ಚಿನವು", "home.trendingText": "ಈ ಋತುವಿನಲ್ಲಿ ರೈತರು ಆಯ್ಕೆ ಮಾಡಿದ, ಹೊಲದಲ್ಲಿ ಪರೀಕ್ಷಿಸಿದ ಉಪಕರಣಗಳು.", "home.viewAll": "ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು", "home.quality": "ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ · ತಜ್ಞರ ಸಹಾಯ · 1 ವರ್ಷದ ವಾರಂಟಿ", "home.allProducts": "ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು",
    "home.aboutTitle": "ಅನ್ನಪೂರ್ಣ ಅಗ್ರೋ ಇಂಡಸ್ಟ್ರೀಸ್ ಬಗ್ಗೆ", "home.aboutText": "ಟ್ರಾಕ್ಟರ್ ಮೌಂಟೆಡ್ ಸ್ಪ್ರೇಯರ್‌ಗಳು ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಕೃಷಿ ಉಪಕರಣಗಳನ್ನು ತಯಾರಿಸುವ ISO ಪ್ರಮಾಣಿತ, ಸರ್ಕಾರದ ಅನುಮೋದಿತ ಸಂಸ್ಥೆ.", "home.aboutText2": "ರೈತರ ಕಾರ್ಮಿಕ ವೆಚ್ಚ ಕಡಿಮೆ ಮಾಡಿ ಉತ್ಪಾದಕತೆ ಹೆಚ್ಚಿಸುವ ಪ್ರಾಯೋಗಿಕ ಯಂತ್ರಗಳನ್ನು ನಮ್ಮ ಎಂಜಿನಿಯರ್‌ಗಳು ವಿನ್ಯಾಸಗೊಳಿಸುತ್ತಾರೆ.", "home.productsStat": "ಉತ್ಪನ್ನಗಳು", "home.farmersStat": "ಸಂತೃಪ್ತ ರೈತರು", "home.categoriesStat": "ವರ್ಗಗಳು", "home.warrantyStat": "ವಾರಂಟಿ",
    "category.Rotovators": "ರೋಟಾವೇಟರ್‌ಗಳು", "category.Sprayer": "ಸ್ಪ್ರೇಯರ್‌ಗಳು", "category.Ploughs": "ನೇಗಿಲುಗಳು", "category.Baling Machines": "ಬೇಲರ್‌ಗಳು", "category.Wheels": "ಚಕ್ರಗಳು", "category.Cultivator": "ಕಲ್ಟಿವೇಟರ್‌ಗಳು", "category.Chaff Cutter": "ಮೇವು ಕತ್ತರಿಸುವ ಯಂತ್ರ", "category.Harvester Attachments": "ಹಾರ್ವೆಸ್ಟರ್ ಉಪಕರಣಗಳು", "category.Seed Drilling Equipment": "ಬೀಜ ಬಿತ್ತನೆ ಯಂತ್ರ", "category.Construction Materials": "ನಿರ್ಮಾಣ ಉಪಕರಣಗಳು", "category.Thresher": "ಥ್ರೆಷರ್", "category.Weeder": "ವೀಡರ್", "category.All": "ಎಲ್ಲಾ",
    "shop.badge": "ಭಾರತೀಯ ಕೃಷಿಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ", "shop.title": "ನಿಮ್ಮಂತೆ ಶ್ರಮಿಸುವ ಕೃಷಿ ಉಪಕರಣಗಳು", "shop.description": "ತಜ್ಞರ ಮಾರ್ಗದರ್ಶನ, ಮನೆ ಬಾಗಿಲಿಗೆ ಸೇವೆ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಮಾರಾಟಾನಂತರ ಬೆಂಬಲದೊಂದಿಗೆ ಬಾಳಿಕೆಯ ಯಂತ್ರಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.", "shop.quality": "ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ", "shop.delivery": "ಮನೆ ಬಾಗಿಲಿಗೆ ಸೇವೆ", "shop.trusted": "ರೈತರ ವಿಶ್ವಾಸ", "shop.search": "ಸ್ಪ್ರೇಯರ್, ನೇಗಿಲು, ಕಲ್ಟಿವೇಟರ್ ಹುಡುಕಿ...", "shop.categories": "ವರ್ಗಗಳು", "shop.allCategories": "ಎಲ್ಲಾ ವರ್ಗಗಳು", "shop.collection": "ಉಪಕರಣ ಸಂಗ್ರಹ", "shop.allProducts": "ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು", "shop.products": "ಉತ್ಪನ್ನಗಳು", "shop.noProducts": "ಉತ್ಪನ್ನಗಳು ಸಿಗಲಿಲ್ಲ", "shop.tryAgain": "ಬೇರೆ ಹುಡುಕಾಟ ಅಥವಾ ವರ್ಗ ಪ್ರಯತ್ನಿಸಿ.", "shop.clear": "ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ",
    "product.whatsapp": "ವಾಟ್ಸಾಪ್", "product.testimonials": "ರೈತರ ಅನುಭವಗಳು", "product.testimonialText": "ಈ ಉಪಕರಣ ಬಳಸುತ್ತಿರುವ ರೈತರ ನೈಜ ಅಭಿಪ್ರಾಯಗಳು", "product.related": "ಸಂಬಂಧಿತ ಉತ್ಪನ್ನಗಳು", "product.features": "ಮುಖ್ಯ ವೈಶಿಷ್ಟ್ಯಗಳು", "product.enquire": "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿ",
    "footer.quick": "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು", "footer.services": "ನಮ್ಮ ಸೇವೆಗಳು", "footer.contact": "ಸಂಪರ್ಕಿಸಿ", "footer.description": "ರೈತರ ಶ್ರಮ, ಸಮಯ ಮತ್ತು ವೆಚ್ಚ ಉಳಿಸುವ ವಿಶ್ವಾಸಾರ್ಹ ಕೃಷಿ ಉಪಕರಣಗಳ ತಯಾರಿಕೆ.", "footer.rights": "ಎಲ್ಲ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.", "footer.developed": "ಅಭಿವೃದ್ಧಿಪಡಿಸಿದವರು",
  },
};

interface LanguageContextValue {
  language: SiteLanguage;
  setLanguage: (language: SiteLanguage) => void;
  t: (key: string, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const getInitialLanguage = (): SiteLanguage => {
  const queryLanguage = new URLSearchParams(window.location.search).get("lang");
  if (queryLanguage && ["en", "te", "hi", "kn"].includes(queryLanguage)) return queryLanguage as SiteLanguage;
  const savedLanguage = localStorage.getItem("annapurna-language");
  return savedLanguage && ["en", "te", "hi", "kn"].includes(savedLanguage) ? savedLanguage as SiteLanguage : "en";
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<SiteLanguage>(getInitialLanguage);

  const setLanguage = useCallback((nextLanguage: SiteLanguage) => {
    setLanguageState(nextLanguage);
    localStorage.setItem("annapurna-language", nextLanguage);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", nextLanguage);
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = "ltr";
  }, [language]);

  const t = useCallback((key: string, fallback?: string) => translations[language][key] || translations.en[key] || fallback || key, [language]);
  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
};
