import { Toaster } from "@/components/ui/toaster";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { SiteThemeProvider } from "@/context/SiteThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import LanguageWelcomeModal from "@/components/LanguageWelcomeModal";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";
import SEO from "@/components/SEO";
import MobileAppNav from "@/components/MobileAppNav";
import Index from "./pages/Index";

const Shop = lazy(() => import("./pages/Shop"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Blog = lazy(() => import("./pages/Blog"));
const StateService = lazy(() => import("./pages/StateService"));
const EquipmentLanding = lazy(() => import("./pages/EquipmentLanding"));
const GoogleAdsLanding = lazy(() => import("./pages/GoogleAdsLanding"));
const WestGodavariService = lazy(() => import("./pages/WestGodavariService"));
const ServiceAreas = lazy(() => import("./pages/ServiceAreas"));
const LocationLanding = lazy(() => import("./pages/LocationLanding"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));

// Customer Account
const CustomerLayout = lazy(() => import("./components/customer/CustomerLayout"));
const AccountOrders = lazy(() => import("./pages/account/AccountOrders"));
const AccountProfile = lazy(() => import("./pages/account/AccountProfile"));
const AccountAddresses = lazy(() => import("./pages/account/AccountAddresses"));
const AccountWishlist = lazy(() => import("./pages/account/AccountWishlist"));

// Admin
const AdminLayout = lazy(() => import("./components/admin/AdminLayout"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminProducts = lazy(() => import("./pages/admin/AdminProducts"));
const AdminCategories = lazy(() => import("./pages/admin/AdminCategories"));
const AdminInventory = lazy(() => import("./pages/admin/AdminInventory"));
const AdminOrders = lazy(() => import("./pages/admin/AdminOrders"));
const AdminCustomers = lazy(() => import("./pages/admin/AdminCustomers"));
const AdminContent = lazy(() => import("./pages/admin/AdminContent"));
const AdminReports = lazy(() => import("./pages/admin/AdminReports"));
const AdminSettings = lazy(() => import("./pages/admin/AdminSettings"));

const App = () => (
  <LanguageProvider>
      <LanguageWelcomeModal />
      <SiteThemeProvider>
          <Toaster />
          <BrowserRouter>
            <ScrollToTop />
            <SEO />
            <Suspense fallback={<div className="min-h-screen bg-[#fffdf7]" aria-label="Loading page" />}>
            <Routes>
              {/* Admin routes - no header/footer */}
              <Route path="/admin" element={<AuthProvider><AdminLayout /></AuthProvider>}>
                <Route index element={<AdminDashboard />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="categories" element={<AdminCategories />} />
                <Route path="inventory" element={<AdminInventory />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="customers" element={<AdminCustomers />} />
                <Route path="content" element={<AdminContent />} />
                <Route path="reports" element={<AdminReports />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>

              {/* Focused paid-campaign landing page without site navigation distractions */}
              <Route path="/agricultural-equipment-offer" element={<GoogleAdsLanding />} />

              {/* Public routes with header/footer */}
              <Route
                path="*"
                element={
                  <>
                    <Header />
                    <Routes>
                      <Route path="/" element={<Index />} />
                      <Route path="/shop" element={<Shop />} />
                      <Route path="/product/:id" element={<ProductDetail />} />
                      <Route path="/cart" element={<Navigate to="/" replace />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/blog" element={<Blog />} />
                      <Route path="/telangana" element={<StateService />} />
                      <Route path="/andhra-pradesh" element={<StateService />} />
                      <Route path="/andhra-pradesh/west-godavari-farm-equipment" element={<WestGodavariService />} />
                      <Route path="/service-areas" element={<ServiceAreas />} />
                      <Route path="/andhra-pradesh/west-godavari/:town" element={<LocationLanding />} />
                      <Route path="/farm-equipment/:slug" element={<EquipmentLanding />} />
                      <Route path="/login" element={<AuthProvider><Login /></AuthProvider>} />
                      <Route path="/signup" element={<AuthProvider><Signup /></AuthProvider>} />
                      <Route path="/forgot-password" element={<AuthProvider><ForgotPassword /></AuthProvider>} />

                      {/* Customer Account */}
                      <Route path="/account" element={<AuthProvider><CustomerLayout /></AuthProvider>}>
                        <Route index element={<Navigate to="orders" replace />} />
                        <Route path="orders" element={<AccountOrders />} />
                        <Route path="profile" element={<AccountProfile />} />
                        <Route path="addresses" element={<AccountAddresses />} />
                        <Route path="wishlist" element={<AccountWishlist />} />
                      </Route>

                      <Route path="/profile" element={<Navigate to="/account" replace />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                    <Footer />
                    <MobileAppNav />
                    <WhatsAppButton />
                  </>
                }
              />
            </Routes>
            </Suspense>
          </BrowserRouter>
      </SiteThemeProvider>
  </LanguageProvider>
);

export default App;
