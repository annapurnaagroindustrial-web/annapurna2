import type { SiteLanguage } from "@/context/LanguageContext";

const equipmentTerms: Record<Exclude<SiteLanguage, "en">, Array<[string, string]>> = {
  te: [
    ["TANK MOUNTED SPRAYER", "ట్యాంక్ మౌంటెడ్ స్ప్రేయర్"], ["HYDROILIC DISC PLOUGH", "హైడ్రాలిక్ డిస్క్ నాగలి"],
    ["HYDROILIC PLOUGH", "హైడ్రాలిక్ నాగలి"], ["PADDY SPECIAL", "వరి ప్రత్యేక"], ["GROUNDNUT DIGGER", "వేరుశనగ డిగ్గర్"],
    ["MULTICROP THRESHER", "బహుళ పంట నూర్పిడి యంత్రం"], ["SEED DRILLER", "విత్తన డ్రిల్లర్"], ["POWER WEEDER", "పవర్ వీడర్"],
    ["CHAFF CUTTER", "మేత కట్టర్"], ["ROUND BALER", "రౌండ్ బేలర్"], ["SLIM WHEELS", "సన్నని చక్రాలు"],
    ["SIDE SHIFT ROTAVATOR", "సైడ్ షిఫ్ట్ రోటావేటర్"], ["ROTAVATOR", "రోటావేటర్"], ["DOZER PLOUGH", "డోజర్ నాగలి"],
    ["DISC PLOUGH", "డిస్క్ నాగలి"], ["PLOUGH", "నాగలి"], ["CULTIVATOR", "కల్టివేటర్"], ["SPRAYER", "స్ప్రేయర్"],
    ["BALER", "బేలర్"], ["WHEELS", "చక్రాలు"], ["WHEEL", "చక్రం"], ["BLADE", "బ్లేడ్"], ["WITHOUT HUB", "హబ్ లేకుండా"],
    ["EXTRA WIDE", "అదనపు వెడల్పు"], ["MINI", "మినీ"], ["MODEL", "మోడల్"], ["AUTO ROLLER", "ఆటో రోలర్"],
  ],
  hi: [
    ["TANK MOUNTED SPRAYER", "टैंक माउंटेड स्प्रेयर"], ["HYDROILIC DISC PLOUGH", "हाइड्रोलिक डिस्क हल"],
    ["HYDROILIC PLOUGH", "हाइड्रोलिक हल"], ["PADDY SPECIAL", "धान विशेष"], ["GROUNDNUT DIGGER", "मूंगफली खोदने की मशीन"],
    ["MULTICROP THRESHER", "बहुफसली थ्रेशर"], ["SEED DRILLER", "बीज ड्रिलर"], ["POWER WEEDER", "पावर वीडर"],
    ["CHAFF CUTTER", "चारा काटने की मशीन"], ["ROUND BALER", "राउंड बेलर"], ["SLIM WHEELS", "पतले पहिए"],
    ["SIDE SHIFT ROTAVATOR", "साइड शिफ्ट रोटावेटर"], ["ROTAVATOR", "रोटावेटर"], ["DOZER PLOUGH", "डोजर हल"],
    ["DISC PLOUGH", "डिस्क हल"], ["PLOUGH", "हल"], ["CULTIVATOR", "कल्टीवेटर"], ["SPRAYER", "स्प्रेयर"],
    ["BALER", "बेलर"], ["WHEELS", "पहिए"], ["WHEEL", "पहिया"], ["BLADE", "ब्लेड"], ["WITHOUT HUB", "बिना हब"],
    ["EXTRA WIDE", "अतिरिक्त चौड़ा"], ["MINI", "मिनी"], ["MODEL", "मॉडल"], ["AUTO ROLLER", "ऑटो रोलर"],
  ],
  kn: [
    ["TANK MOUNTED SPRAYER", "ಟ್ಯಾಂಕ್ ಮೌಂಟೆಡ್ ಸ್ಪ್ರೇಯರ್"], ["HYDROILIC DISC PLOUGH", "ಹೈಡ್ರಾಲಿಕ್ ಡಿಸ್ಕ್ ನೇಗಿಲು"],
    ["HYDROILIC PLOUGH", "ಹೈಡ್ರಾಲಿಕ್ ನೇಗಿಲು"], ["PADDY SPECIAL", "ಭತ್ತ ವಿಶೇಷ"], ["GROUNDNUT DIGGER", "ಕಡಲೆಕಾಯಿ ಅಗೆಯುವ ಯಂತ್ರ"],
    ["MULTICROP THRESHER", "ಬಹುಬೆಳೆ ಥ್ರೆಷರ್"], ["SEED DRILLER", "ಬೀಜ ಡ್ರಿಲ್ಲರ್"], ["POWER WEEDER", "ಪವರ್ ವೀಡರ್"],
    ["CHAFF CUTTER", "ಮೇವು ಕತ್ತರಿಸುವ ಯಂತ್ರ"], ["ROUND BALER", "ರೌಂಡ್ ಬೇಲರ್"], ["SLIM WHEELS", "ತೆಳುವಾದ ಚಕ್ರಗಳು"],
    ["SIDE SHIFT ROTAVATOR", "ಸೈಡ್ ಶಿಫ್ಟ್ ರೋಟಾವೇಟರ್"], ["ROTAVATOR", "ರೋಟಾವೇಟರ್"], ["DOZER PLOUGH", "ಡೋಜರ್ ನೇಗಿಲು"],
    ["DISC PLOUGH", "ಡಿಸ್ಕ್ ನೇಗಿಲು"], ["PLOUGH", "ನೇಗಿಲು"], ["CULTIVATOR", "ಕಲ್ಟಿವೇಟರ್"], ["SPRAYER", "ಸ್ಪ್ರೇಯರ್"],
    ["BALER", "ಬೇಲರ್"], ["WHEELS", "ಚಕ್ರಗಳು"], ["WHEEL", "ಚಕ್ರ"], ["BLADE", "ಬ್ಲೇಡ್"], ["WITHOUT HUB", "ಹಬ್ ಇಲ್ಲದೆ"],
    ["EXTRA WIDE", "ಹೆಚ್ಚುವರಿ ಅಗಲ"], ["MINI", "ಮಿನಿ"], ["MODEL", "ಮಾದರಿ"], ["AUTO ROLLER", "ಆಟೋ ರೋಲರ್"],
  ],
};

export const localizeProductName = (name: string, language: SiteLanguage): string => {
  if (language === "en") return name;
  return equipmentTerms[language].reduce(
    (localized, [english, translated]) => localized.replace(new RegExp(english, "gi"), translated),
    name,
  );
};
