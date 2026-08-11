import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type SiteTheme = "editorial" | "showroom" | "marketplace";

export const siteThemes: Array<{
  id: SiteTheme;
  name: string;
  description: string;
  preview: string;
}> = [
  {
    id: "editorial",
    name: "Editorial Harvest",
    description: "Bright, premium and spacious with strong product storytelling.",
    preview: "/images/theme-previews/editorial-harvest-theme-preview.webp",
  },
  {
    id: "showroom",
    name: "Machinery Showroom",
    description: "Bold, high-impact equipment presentation with a darker hero.",
    preview: "/images/theme-previews/premium-showroom-theme-preview.webp",
  },
  {
    id: "marketplace",
    name: "Farmer First Marketplace",
    description: "Warm, approachable and guidance-led for everyday buyers.",
    preview: "/images/theme-previews/farm-marketplace-theme-preview.webp",
  },
];

type SiteThemeContextValue = {
  theme: SiteTheme;
  saving: boolean;
  setTheme: (theme: SiteTheme) => Promise<void>;
};

const SiteThemeContext = createContext<SiteThemeContextValue | null>(null);
const THEME_STORAGE_KEY = "annapurna-site-theme";

const isSiteTheme = (value: unknown): value is SiteTheme =>
  value === "editorial" || value === "showroom" || value === "marketplace";

const getPreviewTheme = (): SiteTheme | null => {
  const value = new URLSearchParams(window.location.search).get("theme");
  return isSiteTheme(value) ? value : null;
};

export const SiteThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setThemeState] = useState<SiteTheme>(() => {
    const previewTheme = getPreviewTheme();
    if (previewTheme) return previewTheme;
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return isSiteTheme(saved) ? saved : "editorial";
  });
  const [saving, setSaving] = useState(false);

  const applyTheme = useCallback((nextTheme: SiteTheme) => {
    setThemeState(nextTheme);
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    document.documentElement.dataset.siteTheme = nextTheme;
  }, []);

  useEffect(() => {
    document.documentElement.dataset.siteTheme = theme;
  }, [theme]);

  useEffect(() => {
    if (getPreviewTheme()) return;
    let unsubscribe: (() => void) | undefined;
    let timeoutId: number | undefined;

    const subscribe = async () => {
      try {
        const { db } = await import("@/lib/firebase");
        if (!db) return;
        const { doc, onSnapshot } = await import("firebase/firestore");
        unsubscribe = onSnapshot(
          doc(db, "products", "_site_appearance"),
          (snapshot) => {
            const savedTheme = snapshot.data()?.theme;
            if (isSiteTheme(savedTheme)) applyTheme(savedTheme);
          },
          () => {
            // Public read rules may be disabled; keep the locally cached theme.
          },
        );
      } catch {
        // Local storage keeps theme selection working when Firebase is unavailable.
      }
    };

    const scheduleSubscription = () => subscribe();
    if ("requestIdleCallback" in window) {
      timeoutId = window.requestIdleCallback(scheduleSubscription, { timeout: 2000 });
    } else {
      timeoutId = window.setTimeout(scheduleSubscription, 1200);
    }
    return () => {
      if (timeoutId !== undefined) {
        if ("cancelIdleCallback" in window) window.cancelIdleCallback(timeoutId);
        else window.clearTimeout(timeoutId);
      }
      unsubscribe?.();
    };
  }, [applyTheme]);

  const setTheme = useCallback(async (nextTheme: SiteTheme) => {
    const previousTheme = theme;
    applyTheme(nextTheme);
    const localDevelopment =
      import.meta.env.DEV && ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
    if (localDevelopment) return;
    setSaving(true);
    try {
      const { db } = await import("@/lib/firebase");
      if (!db) return;
      const { doc, setDoc } = await import("firebase/firestore");
      await setDoc(
        doc(db, "products", "_site_appearance"),
        { kind: "siteAppearance", name: "__SITE_APPEARANCE__", theme: nextTheme },
        { merge: true },
      );
    } catch (error) {
      applyTheme(previousTheme);
      throw error;
    } finally {
      setSaving(false);
    }
  }, [applyTheme, theme]);

  const value = useMemo(() => ({ theme, saving, setTheme }), [theme, saving, setTheme]);
  return <SiteThemeContext.Provider value={value}>{children}</SiteThemeContext.Provider>;
};

export const useSiteTheme = () => {
  const context = useContext(SiteThemeContext);
  if (!context) throw new Error("useSiteTheme must be used within SiteThemeProvider");
  return context;
};
