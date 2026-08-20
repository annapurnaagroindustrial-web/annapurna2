import { createRoot } from "react-dom/client";
import "./index.css";

const root = createRoot(document.getElementById("root")!);
const isCampaignLanding = window.location.pathname === "/agricultural-equipment-offer";

if (isCampaignLanding) {
  import("./entries/GoogleAdsEntry").then(({ default: GoogleAdsEntry }) => root.render(<GoogleAdsEntry />));
} else {
  import("./App").then(({ default: App }) => root.render(<App />));
}
