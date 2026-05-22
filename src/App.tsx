import { useState, useEffect } from "react";
import { ActiveRole, Product, RFQRequest, Reseller, CartItem } from "./types";
import { INITIAL_PRODUCTS, INITIAL_RFQS, INITIAL_RESELLERS } from "./data";

import RoleSelector from "./components/RoleSelector";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductSection from "./components/ProductSection";
import ProcurementSection from "./components/ProcurementSection";
import ResellerPlansSection from "./components/ResellerPlansSection";
import FeaturesSection from "./components/FeaturesSection";
import AdminSection from "./components/AdminSection";
import Footer from "./components/Footer";
import NotificationToast from "./components/NotificationToast";

export default function App() {
  // Application Roles
  const [currentRole, setCurrentRole] = useState<ActiveRole>("Customer");

  // Core Databases
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [rfqs, setRfqs] = useState<RFQRequest[]>(INITIAL_RFQS);
  const [resellers, setResellers] = useState<Reseller[]>(INITIAL_RESELLERS);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Toast Notification State
  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "info" | "error";
  } | null>(null);

  // Toast trigger wrapper
  const triggerNotification = (message: string, type: "success" | "info" | "error" = "success") => {
    setNotification({ message, type });
  };

  // 1. Cart Management: Adding material to quote builder
  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        triggerNotification(`Added standard quantity for ${product.name}.`, "success");
        return prevCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      triggerNotification(`${product.name} appended to your sourcing lists.`, "success");
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  // 2. Cart Management: Removing item
  const handleRemoveFromCart = (prodId: string) => {
    setCart((prevCart) => {
      const target = prevCart.find((item) => item.product.id === prodId);
      if (target) {
        triggerNotification(`Removed ${target.product.name} from sifter list.`, "info");
      }
      return prevCart.filter((item) => item.product.id !== prodId);
    });
  };

  // 3. Cart Management: Clear Cart
  const handleClearCart = () => {
    setCart([]);
    triggerNotification("Sourcing cart cache wiped.", "info");
  };

  // 4. Cart Management: Formulate bulk RFQ quote list
  const handleSubmitCartQuote = () => {
    if (cart.length === 0) return;

    if (currentRole === "Customer") {
      // Automatic conversion into full-featured project submittal RFQ request
      const itemsList = cart.map((item) => `${item.quantity}x ${item.product.name}`).join(", ");
      const totalCost = cart.reduce((acc, current) => acc + current.product.price * current.quantity, 0);

      const newRfq: RFQRequest = {
        id: `rfq-${Date.now()}`,
        entityName: "Online Sourcing Portal Checkout",
        taxId: "EST-TAX-ONLINE-88",
        address: "Pending Shipping Destination Coordinates",
        requirements: `Bulk Sourcing Sifter: [${itemsList}]. Total Estimated Value of materials: $${totalCost.toLocaleString()}.`,
        timeline: "Needs immediate delivery. Commencing within 14 business days.",
        status: "Pending",
        date: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }),
        category: "Multi-Segment Sourcing",
      };

      setRfqs((prev) => [newRfq, ...prev]);
      triggerNotification("Materials compilation converted to live RFQ. Monitor state in Admin Terminal tab!", "success");
    } else if (currentRole === "Reseller") {
      // Creates a direct order dispatch record
      triggerNotification("Wholesale partner order completed. Fleet dispatched from loading bays.", "success");
    }

    setCart([]);
  };

  // 5. Procurement Form Quote Submittal
  const handleProcurementRFQ = (formData: Omit<RFQRequest, "id" | "status" | "date">) => {
    const newRfq: RFQRequest = {
      ...formData,
      id: `rfq-${Date.now()}`,
      status: "Pending",
      date: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }),
    };

    setRfqs((prev) => [newRfq, ...prev]);
    triggerNotification("Commercial project RFQ created. Sync complete.", "success");
  };

  // 6. Admin Panel: Upload custom product item specs
  const handleUploadProduct = (uploaded: Omit<Product, "id" | "createdBy">) => {
    const newProduct: Product = {
      ...uploaded,
      id: `prod-user-${Date.now()}`,
      createdBy: "Admin",
    };

    setProducts((prev) => [newProduct, ...prev]);
    triggerNotification(`Material spec: ${uploaded.name} published across core databases!`, "success");
  };

  // 7. Admin Panel: Approve/Decline specific RFQs
  const handleUpdateRFQStatus = (id: string, status: "Approved" | "Declined") => {
    setRfqs((prev) =>
      prev.map((rfq) => (rfq.id === id ? { ...rfq, status } : rfq))
    );
    triggerNotification(`RFQ status marked as ${status}. Logistics updated.`, status === "Approved" ? "success" : "error");
  };

  // 8. Reseller Subscription Registration Flow
  const handleAddReseller = (partner: Omit<Reseller, "id" | "joinedDate" | "storageUsed">) => {
    // Determine allocation details based on reseller plan tier selected
    let storageAllocation = "10 GB";
    if (partner.plan === "Business Plan") storageAllocation = "50 TB";
    if (partner.plan === "Enterprise Plan") storageAllocation = "200 TB"; // Note: system limits allow custom allocations

    const newReseller: Reseller = {
      ...partner,
      id: `res-user-${Date.now()}`,
      joinedDate: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }),
      storageUsed: storageAllocation,
    };

    setResellers((prev) => [newReseller, ...prev]);
    triggerNotification(`Enterprise Node configuration authorized for ${partner.name}!`, "success");
  };

  // 9. Admin Panel: Terminate subscription
  const handleDeleteReseller = (id: string) => {
    const target = resellers.find((r) => r.id === id);
    setResellers((prev) => prev.filter((r) => r.id !== id));
    if (target) {
      triggerNotification(`Evicted reseller: ${target.name} nodes. Partitions sanitized.`, "error");
    }
  };

  // Scrolling automation utility
  const handleScrollToSection = (id: string) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between font-sans">
      <div id="top" />

      {/* Persistent Multi-Role simulation bar */}
      <RoleSelector
        currentRole={currentRole}
        onChangeRole={(role) => {
          setCurrentRole(role);
          triggerNotification(`Switched operational view to ${role} perspective.`, "info");
        }}
      />

      {/* Main Responsive Header and navigation bar */}
      <Header
        currentRole={currentRole}
        cart={cart}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onSubmitCartQuote={handleSubmitCartQuote}
        onScrollToSection={handleScrollToSection}
      />

      {/* Immersive Animated Sourcing Hero section */}
      <Hero
        currentRole={currentRole}
        onScrollToSection={handleScrollToSection}
        onChangeRole={(role) => {
          setCurrentRole(role);
          triggerNotification(`Switched perspective: ${role}.`, "info");
        }}
      />

      <main className="flex-grow">
        {/* Render catalog only for users / wholesale buyers */}
        <ProductSection
          products={products}
          currentRole={currentRole}
          onAddToCart={handleAddToCart}
          cartIds={cart.map((item) => item.product.id)}
        />

        {/* Reseller Subscription Modules */}
        <ResellerPlansSection onAddReseller={handleAddReseller} />

        {/* Dynamic Comparative Synchronizations and Feature Maps */}
        <FeaturesSection />

        {/* Client Sourcing and RFQ Pipeline */}
        {currentRole !== "Admin" && (
          <ProcurementSection onSubmitRFQ={handleProcurementRFQ} />
        )}

        {/* Admin Dashboard Controls Tunnel */}
        {currentRole === "Admin" && (
          <AdminSection
            products={products}
            rfqs={rfqs}
            resellers={resellers}
            onUploadProduct={handleUploadProduct}
            onUpdateRFQStatus={handleUpdateRFQStatus}
            onDeleteReseller={handleDeleteReseller}
          />
        )}
      </main>

      {/* Brand contacts footer */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* Animated toast alerts helper */}
      {notification && (
        <NotificationToast
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
}
