import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const AdminSettings = () => {
  const { toast } = useToast();
  const [company, setCompany] = useState({
    name: "Annapurna Agro Industries",
    email: "info@annapurnaagro.com",
    phone: "+91 98765 43210",
    address: "Industrial Area, Hyderabad, Telangana",
    gst: "36XXXXXXXXXX1Z5",
  });
  const [site, setSite] = useState({
    currency: "INR",
    taxRate: "18",
    shippingCharge: "500",
    freeShippingAbove: "10000",
  });

  const handleSaveCompany = () => toast({ title: "Company info saved!" });
  const handleSaveSite = () => toast({ title: "Site settings saved!" });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">Configure your store</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Company Info */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <h2 className="font-semibold text-foreground">Company Information</h2>
          <div><Label>Company Name</Label><Input value={company.name} onChange={(e) => setCompany({ ...company, name: e.target.value })} /></div>
          <div><Label>Email</Label><Input value={company.email} onChange={(e) => setCompany({ ...company, email: e.target.value })} /></div>
          <div><Label>Phone</Label><Input value={company.phone} onChange={(e) => setCompany({ ...company, phone: e.target.value })} /></div>
          <div><Label>Address</Label><Input value={company.address} onChange={(e) => setCompany({ ...company, address: e.target.value })} /></div>
          <div><Label>GST Number</Label><Input value={company.gst} onChange={(e) => setCompany({ ...company, gst: e.target.value })} /></div>
          <Button onClick={handleSaveCompany}>Save Company Info</Button>
        </div>

        {/* Site Settings */}
        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <h2 className="font-semibold text-foreground">Site Settings</h2>
          <div><Label>Currency</Label><Input value={site.currency} onChange={(e) => setSite({ ...site, currency: e.target.value })} /></div>
          <div><Label>Tax Rate (%)</Label><Input type="number" value={site.taxRate} onChange={(e) => setSite({ ...site, taxRate: e.target.value })} /></div>
          <div><Label>Shipping Charge (₹)</Label><Input type="number" value={site.shippingCharge} onChange={(e) => setSite({ ...site, shippingCharge: e.target.value })} /></div>
          <div><Label>Free Shipping Above (₹)</Label><Input type="number" value={site.freeShippingAbove} onChange={(e) => setSite({ ...site, freeShippingAbove: e.target.value })} /></div>
          <Button onClick={handleSaveSite}>Save Site Settings</Button>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
