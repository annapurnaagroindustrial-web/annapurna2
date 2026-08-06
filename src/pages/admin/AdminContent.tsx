import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const AdminContent = () => {
  const { toast } = useToast();
  const [aboutText, setAboutText] = useState("Annapurna Agro Industries is a leading provider of agricultural equipment and machinery. We are committed to empowering Indian farmers with world-class tools.");
  const [contactInfo, setContactInfo] = useState({ phone: "+91 98765 43210", email: "info@annapurnaagro.com", address: "Industrial Area, Hyderabad, Telangana" });
  const [banners, setBanners] = useState([
    { id: "1", title: "Rabi Season Sale", subtitle: "Flat 30% off on Rotavators", image: "/images/rabi-season-rotavator-offer-banner.jpg" },
    { id: "2", title: "New Arrivals", subtitle: "Check out our latest equipment", image: "/images/new-farm-equipment-arrivals-banner.jpg" },
  ]);

  const handleSaveAbout = () => toast({ title: "About Us content saved!" });
  const handleSaveContact = () => toast({ title: "Contact info saved!" });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Content Management</h1>
        <p className="text-sm text-muted-foreground">Manage your site's pages and banners</p>
      </div>

      <Tabs defaultValue="about">
        <TabsList>
          <TabsTrigger value="about">About Us</TabsTrigger>
          <TabsTrigger value="contact">Contact Info</TabsTrigger>
          <TabsTrigger value="banners">Banners</TabsTrigger>
        </TabsList>

        <TabsContent value="about" className="mt-4">
          <div className="bg-card border border-border rounded-xl p-6 space-y-4">
            <Label>About Us Text</Label>
            <Textarea value={aboutText} onChange={(e) => setAboutText(e.target.value)} rows={6} />
            <Button onClick={handleSaveAbout}>Save Changes</Button>
          </div>
        </TabsContent>

        <TabsContent value="contact" className="mt-4">
          <div className="bg-card border border-border rounded-xl p-6 space-y-4">
            <div><Label>Phone</Label><Input value={contactInfo.phone} onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })} /></div>
            <div><Label>Email</Label><Input value={contactInfo.email} onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })} /></div>
            <div><Label>Address</Label><Input value={contactInfo.address} onChange={(e) => setContactInfo({ ...contactInfo, address: e.target.value })} /></div>
            <Button onClick={handleSaveContact}>Save Changes</Button>
          </div>
        </TabsContent>

        <TabsContent value="banners" className="mt-4">
          <div className="space-y-4">
            {banners.map((banner) => (
              <div key={banner.id} className="bg-card border border-border rounded-xl p-4 flex items-center gap-4">
                <img src={banner.image} alt={banner.title} className="h-16 w-24 rounded object-cover" />
                <div className="flex-1">
                  <p className="font-medium text-foreground">{banner.title}</p>
                  <p className="text-sm text-muted-foreground">{banner.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminContent;
