import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart, Menu, X, Globe, User, LogOut, Check, ShoppingBag } from "lucide-react";
import { ActiveRole, CartItem } from "../types";

interface HeaderProps {
  currentRole: ActiveRole;
  cart: CartItem[];
  onRemoveFromCart: (prodId: string) => void;
  onClearCart: () => void;
  onSubmitCartQuote: () => void;
  onScrollToSection: (id: string) => void;
}

export default function Header({
  currentRole,
  cart,
  onRemoveFromCart,
  onClearCart,
  onSubmitCartQuote,
  onScrollToSection,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => {
    // Resellers get a 20% wholesale discount
    const price = currentRole === "Reseller" ? item.product.price * 0.8 : item.product.price;
    return sum + price * item.quantity;
  }, 0);

  const getNavLinks = () => {
    switch (currentRole) {
      case "Admin":
        return [
          { name: "Analytics", id: "admin-analytics" },
          { name: "Upload Product", id: "admin-uploader" },
          { name: "RFQ Manager", id: "admin-rfqs" },
        ];
      case "Reseller":
        return [
          { name: "Wholesale Catalog", id: "catalog" },
          { name: "Reseller Plans", id: "reseller-plans" },
          { name: "B2B Features", id: "features-grid" },
          { name: "Contact & Support", id: "contact" },
        ];
      case "Customer":
      default:
        return [
          { name: "Catalog", id: "catalog" },
          { name: "Procurement / RFQ", id: "procurement" },
          { name: "Reseller Program", id: "reseller-plans" },
          { name: "B2B Features", id: "features-grid" },
          { name: "Contact", id: "contact" },
        ];
    }
  };

  const navLinks = getNavLinks();

  return (
    <>
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onScrollToSection("top")}>
            <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-blue-500/10 font-display">
              BC
            </div>
            <div>
              <p className="text-xl font-bold font-display tracking-tight text-white m-0">
                BuildCore <span className="text-blue-500 font-medium">Supply</span>
              </p>
              <p className="text-3xs font-mono text-[#94a3b8] uppercase tracking-widest leading-none">
                Industrial B2B Network
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onScrollToSection(link.id)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 transition-all font-sans cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Future In-App Store Indicator */}
            {currentRole !== "Admin" && (
              <div className="relative">
                <div
                  className="p-2.5 rounded-xl border border-slate-800 bg-slate-950/20 text-slate-400 text-xs flex items-center gap-2 select-none"
                  title="Direct transactional store integration launches in a future build."
                >
                  <ShoppingCart className="w-4.5 h-4.5 text-slate-500" />
                  <span className="hidden sm:inline font-medium text-slate-300">Store: Coming Soon</span>
                  <span className="px-1.5 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded text-4xs font-mono uppercase font-black">Upcoming</span>
                </div>
              </div>
            )}

            {/* Simulated Session Status Info */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/60 border border-slate-800 text-xs text-slate-400 font-mono">
              <User className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>{currentRole === "Admin" ? "SuperAdmin" : currentRole === "Reseller" ? "Approved Reseller" : "Retail Customer"}</span>
            </div>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl border border-slate-800 text-slate-300 hover:text-white transition-all cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-slate-800 bg-slate-950 text-white font-sans overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onScrollToSection(link.id);
                    }}
                    className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 transition-all"
                  >
                    {link.name}
                  </button>
                ))}
                <div className="h-[1px] bg-slate-800/80 my-2" />
                <div className="flex items-center gap-2 px-4 py-2 text-xs text-[#94a3b8] font-mono">
                  <User className="w-3.5 h-3.5 text-blue-400" />
                  <span>Session: {currentRole} View</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Cart Drawer Overlay */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-50 transition-opacity"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 max-w-md w-full bg-slate-900 border-l border-slate-800 text-white shadow-2xl z-50 flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-slate-850 flex justify-between items-center bg-slate-950">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-blue-500" />
                  <h4 className="text-xl font-bold font-display tracking-tight">
                    {currentRole === "Reseller" ? "Wholesale Order Cart" : "RFQ Quote Builder"}
                  </h4>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="p-6 overflow-y-auto flex-1 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20">
                    <div className="w-16 h-16 rounded-full bg-slate-950 border border-slate-850 flex items-center justify-center text-slate-600 mb-4 text-2xl">
                      🛠️
                    </div>
                    <p className="font-display font-medium text-slate-300">Your Builder Cart is Empty</p>
                    <p className="text-xs text-slate-500 max-w-xxs mt-1 mx-auto">
                      Navigate to our catalog below to add premium concrete, coatings, or heavy-duty steel grinding balls to your quote list.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-[#94a3b8] text-xs font-mono uppercase tracking-wider">
                      Selected materials list:
                    </p>
                    {cart.map((item) => {
                      return (
                        <div
                          key={item.product.id}
                          className="flex justify-between items-center gap-3 p-3.5 rounded-xl border border-slate-800/80 bg-slate-950/40 hover:bg-slate-950 transition-all"
                        >
                          <div>
                            <p className="text-sm font-semibold text-slate-200 line-clamp-1">
                              {item.product.name}
                            </p>
                            <p className="text-xs font-mono text-slate-400 flex items-center gap-1">
                              <span>Required Dispatch Pack Capacity Unit Size</span>
                            </p>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-xs font-extrabold text-blue-400 font-mono">
                              Qty: {item.quantity}
                            </span>
                            <button
                              onClick={() => onRemoveFromCart(item.product.id)}
                              className="text-rose-400 hover:text-rose-300 p-1 text-xs underline cursor-pointer hover:bg-rose-950/30 rounded-lg"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-slate-850 bg-slate-950 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Total Sourcing Segment Count:</span>
                    <span className="text-xl font-extrabold font-mono text-blue-400">
                      {cartCount} Items
                    </span>
                  </div>

                  <p className="text-3xs text-[#94a3b8] leading-normal font-mono">
                    * {currentRole === "Reseller" 
                      ? "Wholesale delivery logs applied. Priority dispatch routes calculated upon GPS heavy container fleet coordination." 
                      : "Sourcing is organized in multi-tenant files. Route to proper Reseller Perspective to configure custom limits."}
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      onClick={onClearCart}
                      className="border border-slate-800 hover:bg-slate-900 text-slate-300 py-3 rounded-xl text-xs font-bold font-display cursor-pointer"
                    >
                      Empty Cart
                    </button>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        onSubmitCartQuote();
                      }}
                      className="bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl text-xs font-bold font-display shadow-lg shadow-blue-500/10 cursor-pointer flex items-center justify-center gap-2"
                    >
                      {currentRole === "Reseller" ? "Submit Wholesale Order" : "Submit RFQ List"}
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
