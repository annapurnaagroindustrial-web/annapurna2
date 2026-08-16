import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Check, IndianRupee, Loader2, Palette } from "lucide-react";
import { siteThemes, useSiteTheme, type SiteTheme } from "@/context/SiteThemeContext";
import { Switch } from "@/components/ui/switch";

const AdminSettings = () => {
  const { toast } = useToast();
  const { theme, saving, showProductPrices, setTheme, setShowProductPrices } = useSiteTheme();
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
  const handleThemeChange = async (nextTheme: SiteTheme) => {
    try {
      await setTheme(nextTheme);
      toast({ title: "Website theme updated", description: "The new design is now live for customers." });
    } catch (error: any) {
      toast({ title: "Could not update theme", description: error?.message, variant: "destructive" });
    }
  };
  const handlePriceVisibilityChange = async (show: boolean) => {
    try {
      await setShowProductPrices(show);
      toast({
        title: show ? "Product prices are now visible" : "Product prices are now hidden",
        description: show ? "Customers can now see prices across the website." : "Customers will be asked to enquire for pricing.",
      });
    } catch (error: any) {
      toast({ title: "Could not update price visibility", description: error?.message, variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">Configure your store</p>
      </div>

      <section className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="flex items-start gap-3 border-b border-border p-5 md:p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Palette className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-semibold text-foreground">Customer Website Theme</h2>
            <p className="text-sm text-muted-foreground">Choose the design customers see across the website.</p>
          </div>
        </div>
        <div className="grid gap-5 p-5 md:grid-cols-3 md:p-6">
          {siteThemes.map((option) => {
            const selected = theme === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleThemeChange(option.id)}
                disabled={saving}
                className={`group overflow-hidden rounded-xl border-2 bg-background text-left transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-wait disabled:opacity-70 ${
                  selected ? "border-primary ring-2 ring-primary/15" : "border-border hover:border-primary/40"
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <img src={option.preview} alt={`${option.name} theme preview`} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" />
                  {selected && (
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
                      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-semibold text-foreground">{option.name}</h3>
                    {selected && <span className="text-xs font-semibold text-primary">Active</span>}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{option.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-5 md:p-6">
        <div className="flex items-center justify-between gap-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <IndianRupee className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-semibold text-foreground">Show Product Prices</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Enable this only when customers should see prices on product cards, product pages and search previews.
              </p>
              <p className="mt-2 text-xs font-semibold text-primary">
                Current status: {showProductPrices ? "Visible" : "Hidden"}
              </p>
            </div>
          </div>
          <Switch
            checked={showProductPrices}
            onCheckedChange={handlePriceVisibilityChange}
            disabled={saving}
            aria-label="Show product prices on the customer website"
          />
        </div>
      </section>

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
