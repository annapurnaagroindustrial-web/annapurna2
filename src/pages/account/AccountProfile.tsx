import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { User, Mail, Phone, Edit2, Check } from "lucide-react";

const AccountProfile = () => {
  const { user } = useAuth();
  const [editing, setEditing] = useState<string | null>(null);
  const [profile, setProfile] = useState({
    firstName: user?.displayName?.split(" ")[0] || "",
    lastName: user?.displayName?.split(" ").slice(1).join(" ") || "",
    email: user?.email || "",
    phone: "",
    gender: "",
  });

  const handleSave = (field: string) => {
    setEditing(null);
    toast.success(`${field} updated successfully`);
  };

  return (
    <div className="space-y-4">
      {/* Personal Info */}
      <div className="bg-card border border-border rounded-lg">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <h2 className="font-semibold text-foreground">Personal Information</h2>
          {editing !== "name" ? (
            <button onClick={() => setEditing("name")} className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
              <Edit2 className="h-3.5 w-3.5" /> Edit
            </button>
          ) : (
            <button onClick={() => handleSave("Name")} className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
              <Check className="h-3.5 w-3.5" /> Save
            </button>
          )}
        </div>
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">First Name</label>
              <Input
                value={profile.firstName}
                onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                disabled={editing !== "name"}
                className="disabled:opacity-70"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Last Name</label>
              <Input
                value={profile.lastName}
                onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                disabled={editing !== "name"}
                className="disabled:opacity-70"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-muted-foreground mb-2 block">Your Gender</label>
            <div className="flex gap-4">
              {["Male", "Female"].map((g) => (
                <label key={g} className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={profile.gender === g}
                    onChange={() => setProfile({ ...profile, gender: g })}
                    disabled={editing !== "name"}
                    className="accent-primary"
                  />
                  {g}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Email */}
      <div className="bg-card border border-border rounded-lg">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <h2 className="font-semibold text-foreground">Email Address</h2>
        </div>
        <div className="p-5">
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-muted-foreground" />
            <span className="text-foreground">{user?.email || "Not provided"}</span>
          </div>
        </div>
      </div>

      {/* Phone */}
      <div className="bg-card border border-border rounded-lg">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <h2 className="font-semibold text-foreground">Mobile Number</h2>
          {editing !== "phone" ? (
            <button onClick={() => setEditing("phone")} className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
              <Edit2 className="h-3.5 w-3.5" /> Edit
            </button>
          ) : (
            <button onClick={() => handleSave("Phone")} className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
              <Check className="h-3.5 w-3.5" /> Save
            </button>
          )}
        </div>
        <div className="p-5">
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-muted-foreground" />
            <Input
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              placeholder="+91 98765 43210"
              disabled={editing !== "phone"}
              className="max-w-xs disabled:opacity-70"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountProfile;
