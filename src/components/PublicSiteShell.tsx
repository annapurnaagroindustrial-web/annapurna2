import { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileAppNav from "@/components/MobileAppNav";
import WhatsAppButton from "@/components/WhatsAppButton";

const PublicSiteShell = ({ children }: { children: ReactNode }) => (
  <>
    <Header />
    {children}
    <Footer />
    <MobileAppNav />
    <WhatsAppButton />
  </>
);

export default PublicSiteShell;
