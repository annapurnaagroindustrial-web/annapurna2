import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, MapPin, Edit2, Trash2, X } from "lucide-react";
import { toast } from "sonner";

interface Address {
  id: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  type: "Home" | "Work";
  isDefault: boolean;
}

const AccountAddresses = () => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", address: "", city: "", state: "", pincode: "", type: "Home" as "Home" | "Work",
  });

  const handleAdd = () => {
    if (!form.name || !form.phone || !form.address || !form.city || !form.state || !form.pincode) {
      toast.error("Please fill all fields");
      return;
    }
    const newAddr: Address = {
      id: Date.now().toString(),
      ...form,
      isDefault: addresses.length === 0,
    };
    setAddresses([...addresses, newAddr]);
    setForm({ name: "", phone: "", address: "", city: "", state: "", pincode: "", type: "Home" });
    setShowForm(false);
    toast.success("Address added successfully");
  };

  const handleDelete = (id: string) => {
    setAddresses(addresses.filter((a) => a.id !== id));
    toast.success("Address removed");
  };

  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-lg p-4 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Manage Addresses</h1>
        {!showForm && (
          <Button variant="outline" size="sm" onClick={() => setShowForm(true)} className="gap-1.5">
            <Plus className="h-4 w-4" /> Add New Address
          </Button>
        )}
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="bg-card border border-primary/20 rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-primary text-sm">ADD A NEW ADDRESS</h3>
            <button onClick={() => setShowForm(false)}>
              <X className="h-5 w-5 text-muted-foreground hover:text-foreground" />
            </button>
          </div>
          <div className="flex gap-3 mb-4">
            {(["Home", "Work"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setForm({ ...form, type: t })}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  form.type === t ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div><Label className="text-xs">Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full Name" /></div>
            <div><Label className="text-xs">Phone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="10-digit number" /></div>
            <div className="sm:col-span-2"><Label className="text-xs">Address</Label><Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="House No., Building, Street" /></div>
            <div><Label className="text-xs">City</Label><Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></div>
            <div><Label className="text-xs">State</Label><Input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} /></div>
            <div><Label className="text-xs">Pincode</Label><Input value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} placeholder="6-digit pincode" /></div>
          </div>
          <div className="flex gap-3 mt-4">
            <Button onClick={handleAdd} size="sm">Save</Button>
            <Button variant="ghost" size="sm" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </div>
      )}

      {/* Address Cards */}
      {addresses.length === 0 && !showForm ? (
        <div className="bg-card border border-border rounded-lg p-12 text-center">
          <MapPin className="h-16 w-16 mx-auto mb-4 text-muted-foreground/30" />
          <h3 className="font-semibold text-foreground mb-1">No saved addresses</h3>
          <p className="text-sm text-muted-foreground">Add a delivery address to get started.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {addresses.map((addr) => (
            <div key={addr.id} className="bg-card border border-border rounded-lg p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-muted text-muted-foreground uppercase">{addr.type}</span>
                    {addr.isDefault && <span className="text-xs text-primary font-medium">Default</span>}
                  </div>
                  <p className="font-semibold text-foreground text-sm">{addr.name} <span className="font-normal text-muted-foreground ml-2">{addr.phone}</span></p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {addr.address}, {addr.city}, {addr.state} - {addr.pincode}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="text-primary text-xs font-medium hover:underline">Edit</button>
                  <button onClick={() => handleDelete(addr.id)} className="text-destructive text-xs font-medium hover:underline">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AccountAddresses;
