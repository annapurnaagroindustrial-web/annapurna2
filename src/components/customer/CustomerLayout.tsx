import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import {
  User, Package, MapPin, Heart, LogOut, ChevronRight, Power, ShieldCheck
} from "lucide-react";

const navItems = [
  {
    label: "MY ORDERS",
    icon: Package,
    path: "/account/orders",
  },
  {
    label: "MY WISHLIST",
    icon: Heart,
    path: "/account/wishlist",
  },
  {
    label: "ACCOUNT SETTINGS",
    icon: User,
    path: "",
    children: [
      { label: "Profile Information", path: "/account/profile" },
      { label: "Manage Addresses", path: "/account/addresses" },
    ],
  },
];

const CustomerLayout = () => {
  const { user, loading, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <div className="text-center space-y-4">
          <h1 className="text-xl font-bold text-foreground">Sign in to view your account</h1>
          <Link to="/login"><Button>Sign In</Button></Link>
        </div>
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="container py-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Left Sidebar */}
          <aside className="w-full lg:w-72 shrink-0 space-y-3">
            {/* User Card */}
            <div className="bg-card border border-border rounded-lg p-4 flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                {(user.displayName || user.email || "U")[0].toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Hello,</p>
                <p className="font-semibold text-foreground truncate">{user.displayName || user.email?.split("@")[0] || "User"}</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              {navItems.map((item, idx) => (
                <div key={idx}>
                  {item.children ? (
                    <div>
                      <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
                        <item.icon className="h-5 w-5 text-primary" />
                        <span className="text-xs font-bold tracking-wide text-muted-foreground">{item.label}</span>
                      </div>
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className={`flex items-center justify-between px-4 py-3 text-sm transition-colors border-b border-border hover:bg-primary/5 ${
                            isActive(child.path)
                              ? "text-primary font-semibold bg-primary/5"
                              : "text-foreground"
                          }`}
                        >
                          <span className="pl-8">{child.label}</span>
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      className={`flex items-center gap-3 px-4 py-3 border-b border-border text-sm transition-colors hover:bg-primary/5 ${
                        isActive(item.path)
                          ? "text-primary font-semibold bg-primary/5"
                          : "text-foreground"
                      }`}
                    >
                      <item.icon className="h-5 w-5 text-primary" />
                      <span className="font-bold text-xs tracking-wide">{item.label}</span>
                      <ChevronRight className="h-4 w-4 text-muted-foreground ml-auto" />
                    </Link>
                  )}
                </div>
              ))}

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 text-sm text-foreground hover:bg-destructive/5 hover:text-destructive transition-colors w-full"
              >
                <Power className="h-5 w-5 text-primary" />
                <span className="font-bold text-xs tracking-wide">LOGOUT</span>
              </button>
            </div>
          </aside>

          {/* Right Content */}
          <main className="flex-1 min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default CustomerLayout;
