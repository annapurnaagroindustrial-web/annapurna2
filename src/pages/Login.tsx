import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Leaf, LockKeyhole } from "lucide-react";
import { motion } from "framer-motion";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login, loginAsAdmin, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const requestedRedirect = searchParams.get("redirect");
  const adminMode = searchParams.get("mode") === "admin" || requestedRedirect?.startsWith("/admin");
  const redirectTo = adminMode ? "/admin" : requestedRedirect?.startsWith("/account") ? requestedRedirect : "/account";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    setIsLoading(true);
    try {
      if (adminMode) await loginAsAdmin(email, password);
      else await login(email, password);
      toast.success(adminMode ? "Admin access verified" : "Welcome back!");
      navigate(redirectTo);
    } catch (error: any) {
      const msg =
        error?.code === "auth/not-admin"
          ? "This Firebase account is not authorized as an administrator."
          : error?.code === "auth/invalid-credential"
          ? "Invalid email or password"
          : error?.code === "auth/too-many-requests"
          ? "Too many attempts. Please try again later."
          : "Login failed. Please try again.";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      toast.success("Welcome back!");
      navigate(redirectTo);
    } catch (error: any) {
      console.error("Google sign-in error:", error?.code, error?.message, error);
      const msg =
        error?.code === "auth/unauthorized-domain"
          ? "This domain is not authorized. Add it to Firebase Console → Authentication → Settings → Authorized domains."
          : error?.code === "auth/popup-blocked"
          ? "Popup was blocked. Please allow popups for this site."
          : error?.code === "auth/internal-error"
          ? "Google sign-in not enabled. Enable it in Firebase Console → Authentication → Sign-in method."
          : `Google sign-in failed: ${error?.code || error?.message || "Unknown error"}`;
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-card border border-border rounded-xl shadow-lg p-8">
          {/* Icon */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mb-4">
              {adminMode ? <LockKeyhole className="w-7 h-7 text-primary-foreground" /> : <Leaf className="w-7 h-7 text-primary-foreground" />}
            </div>
            <h1 className="text-xl font-bold text-foreground">{adminMode ? "Admin Login" : "Welcome Back"}</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {adminMode ? "Use your authorized Firebase administrator account" : "Sign in to your Annapurna Agro account"}
            </p>
          </div>

          {/* Google Sign In */}
          {!adminMode && <Button
            type="button"
            variant="outline"
            className="w-full mb-4 gap-2"
            onClick={handleGoogleLogin}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </Button>}

          {/* Divider */}
          {!adminMode && <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-card px-3 text-muted-foreground">or</span>
            </div>
          </div>}

          {/* Email/Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{adminMode ? "Admin Login ID" : "Email"}</Label>
              <Input
                id="email"
                type="email"
                placeholder={adminMode ? "Enter admin email" : "Enter your email"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                adminMode ? "Secure Admin Login" : "Sign In"
              )}
            </Button>
          </form>

          {/* Forgot Password */}
          <div className="text-right mt-3">
            <Link to="/forgot-password" className="text-sm text-primary hover:underline">
              Forgot password?
            </Link>
          </div>

          {/* Sign Up link */}
          {!adminMode && <p className="text-sm text-muted-foreground text-center mt-5">
            Don't have an account?{" "}
            <Link to="/signup" className="text-primary font-medium hover:underline">
              Sign Up
            </Link>
          </p>}
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
