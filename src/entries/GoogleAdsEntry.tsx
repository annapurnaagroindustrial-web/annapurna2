import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import GoogleAdsLanding from "@/pages/GoogleAdsLanding";

const DESCRIPTION = "Get prices, availability, subsidy guidance and doorstep delivery details for sprayers, rotavators, ploughs, cultivators and farm machinery.";

const GoogleAdsEntry = () => {
  useEffect(() => {
    document.title = "Agricultural Equipment Price & Offers | Annapurna Agro";
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = DESCRIPTION;
  }, []);

  return (
    <BrowserRouter>
      <GoogleAdsLanding />
    </BrowserRouter>
  );
};

export default GoogleAdsEntry;
