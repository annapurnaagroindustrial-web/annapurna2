import { useEffect, useState } from "react";
import { Check, Languages, Sprout } from "lucide-react";
import { SiteLanguage, useLanguage } from "@/context/LanguageContext";

const choices: Array<{
  code: SiteLanguage;
  nativeName: string;
  englishName: string;
  welcome: string;
}> = [
  { code: "te", nativeName: "తెలుగు", englishName: "Telugu", welcome: "స్వాగతం" },
  { code: "en", nativeName: "English", englishName: "English", welcome: "Welcome" },
  { code: "hi", nativeName: "हिन्दी", englishName: "Hindi", welcome: "स्वागत है" },
  { code: "kn", nativeName: "ಕನ್ನಡ", englishName: "Kannada", welcome: "ಸ್ವಾಗತ" },
];

const LanguageWelcomeModal = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (window.location.pathname === "/agricultural-equipment-offer") {
      setIsOpen(false);
      document.body.style.overflow = "";
      return;
    }
    const queryLanguage = new URLSearchParams(window.location.search).get("lang");
    if (queryLanguage && choices.some((choice) => choice.code === queryLanguage)) {
      localStorage.setItem("annapurna-language-selected", "true");
      document.body.style.overflow = "";
      return;
    }
    if (!localStorage.getItem("annapurna-language-selected")) {
      setIsOpen(true);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const chooseLanguage = (code: SiteLanguage) => {
    setLanguage(code);
    localStorage.setItem("annapurna-language-selected", "true");
    setIsOpen(false);
    document.body.style.overflow = "";
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center bg-[#071f12]/75 p-0 backdrop-blur-md sm:items-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-modal-title"
    >
      <div className="relative w-full overflow-hidden rounded-t-[2rem] border border-white/20 bg-[#fffdf7] shadow-2xl sm:max-w-xl sm:rounded-[2rem]">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#075a2d] via-[#0b713a] to-[#0a4b29] px-6 pb-7 pt-8 text-center text-white sm:px-10">
          <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full border-[24px] border-white/5" />
          <div className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-[#f5b818]/15 blur-xl" />
          <div className="relative mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
            <Sprout className="h-7 w-7 text-[#ffd455]" />
          </div>
          <p className="relative text-xs font-bold uppercase tracking-[0.22em] text-[#ffe08a]">Annapurna Agro Industries</p>
          <h2 id="language-modal-title" className="relative mt-2 text-2xl font-extrabold sm:text-3xl">
            Choose your language
          </h2>
          <p className="relative mt-2 text-sm text-white/80 sm:text-base">
            మీ భాషను ఎంచుకోండి · अपनी भाषा चुनें · ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ
          </p>
        </div>

        <div className="px-4 py-5 sm:px-8 sm:py-7">
          <div className="mb-4 flex items-center justify-center gap-2 text-sm font-semibold text-[#40604c]">
            <Languages className="h-4 w-4 text-[#138447]" />
            Select a language to continue
          </div>
          <div className="grid grid-cols-2 gap-3">
            {choices.map((choice) => {
              const selected = language === choice.code;
              return (
                <button
                  key={choice.code}
                  type="button"
                  onClick={() => chooseLanguage(choice.code)}
                  className={`group relative min-h-[94px] rounded-2xl border-2 px-3 py-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#118447] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-[#118447]/20 ${
                    selected ? "border-[#118447] bg-[#edf8f0]" : "border-[#dfe9df] bg-white"
                  }`}
                >
                  {selected && (
                    <span className="absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#118447] text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                  <span className="block text-lg font-extrabold text-[#123d23] sm:text-xl">{choice.nativeName}</span>
                  <span className="mt-1 block text-xs font-medium text-[#6b7e70]">
                    {choice.welcome}{choice.englishName !== choice.nativeName ? ` · ${choice.englishName}` : ""}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-5 text-center text-[11px] leading-relaxed text-[#78847b]">
            You can change the language anytime from the website header.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LanguageWelcomeModal;
