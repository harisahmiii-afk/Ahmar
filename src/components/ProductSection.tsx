import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Hammer, ShoppingCart, Info, Check } from "lucide-react";
import { Product, ActiveRole } from "../types";

interface ProductSectionProps {
  products: Product[];
  currentRole: ActiveRole;
  onAddToCart: (product: Product) => void;
  cartIds: string[];
}

export default function ProductSection({
  products,
  currentRole,
  onAddToCart,
  cartIds,
}: ProductSectionProps) {
  const [activeTab, setActiveTab] = useState<"All" | "Cement" | "Paint" | "Steel Media">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "All", label: "All Materials" },
    { id: "Cement", label: "Cement Products" },
    { id: "Paint", label: "Paints & Coatings" },
    { id: "Steel Media", label: "Steel Grinding Media" },
  ] as const;

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeTab === "All" || product.category === activeTab;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="catalog" className="py-24 bg-white scroll-mt-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h3 className="text-4xl font-extrabold font-display tracking-tight text-slate-900">
            BuildCore Heavy Industrial Catalog
          </h3>
          <p className="text-lg text-slate-600 font-sans leading-relaxed">
            Direct access to manufacturing mill pipelines. Search standard specifications, review material configurations, and assemble bulk orders or commercial RFQs instantly.
          </p>
        </div>

        {/* Search and Filters Controller */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10 bg-slate-50 p-4 rounded-2xl border border-slate-100">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            {categories.map((cat) => {
              const isSelected = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveTab(cat.id);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold font-display cursor-pointer transition-all ${
                    isSelected
                      ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Bar Input */}
          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search specifications, grades, paints..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-white rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-800 transition-all font-sans placeholder-slate-400"
            />
          </div>
        </div>

        {/* Live Active Promo Information Banner */}
        {currentRole === "Reseller" && (
          <div className="mb-10 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-3 font-medium">
            <span className="shrink-0 bg-emerald-500 text-white font-bold px-2 py-0.5 rounded text-3xs font-mono uppercase">Direct Sourcing Active</span>
            <span>You are currently viewing <strong>Wholesale Partner Node Specifications</strong> synced automatically with priority high-volume factory queue allocations.</span>
          </div>
        )}

        {/* Product Grid Layout */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const inCart = cartIds.includes(product.id);

              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className={`group bg-white rounded-2xl shadow-sm border border-slate-200 p-6 overflow-hidden flex flex-col justify-between hover:shadow-md transition-all relative ${
                    product.category === "Cement" ? "border-l-4 border-l-blue-600" :
                    product.category === "Paint" ? "border-l-4 border-l-amber-500" :
                    "border-l-4 border-l-slate-400"
                  }`}
                >
                  {/* Category Pill Tag */}
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-3xs font-mono font-bold uppercase tracking-widest text-[#475569] bg-slate-200/50 px-2.5 py-1 rounded-md">
                      {product.category}
                    </span>
                    {product.createdBy === "Reseller" && (
                      <span className="text-3xs font-mono font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded">
                        Simulated: Reseller Uploaded
                      </span>
                    )}
                  </div>

                  {/* Product Title and Info */}
                  <div className="flex-1 mb-6">
                    <h4 className="text-lg font-bold font-display text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {product.name}
                    </h4>
                    <p className="text-xs text-slate-500 font-sans mt-3 line-clamp-3 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Pricing and Action Row */}
                  <div className="pt-5 border-t border-slate-200/60 mt-auto flex flex-col gap-4">
                    <div className="flex justify-between items-end">
                      <div>
                        {currentRole === "Reseller" ? (
                          <>
                            <span className="block text-3xs font-mono text-[#475569] font-bold uppercase">
                              Retail Tier:
                            </span>
                            <span className="text-sm font-bold font-mono text-emerald-600 block">
                              Sourcing License Approved
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="block text-3xs font-mono text-[#475569] font-bold uppercase">
                              Procurement Protocol:
                            </span>
                            <span className="text-sm font-bold text-blue-600 block">
                              RFQ Submission Only
                            </span>
                          </>
                        )}
                        <span className="text-5xs font-mono text-slate-400 block tracking-wider uppercase mt-1">
                          {product.category === "Steel Media" ? "Per Metric Ton" : product.category === "Paint" ? "Per Industrial Gal" : "Per 50 kg Heavy Bag"}
                        </span>
                      </div>
                    </div>

                    {/* Future In-App Store Button Placement */}
                    {currentRole !== "Admin" ? (
                      <div className="w-full py-3 px-4 rounded-xl text-xs font-bold font-display flex items-center justify-center gap-2 bg-slate-100 border border-slate-200 text-slate-500 select-none">
                        <ShoppingCart className="w-4.5 h-4.5 text-slate-400 shrink-0" />
                        <span>Store Sourcing Coming Soon</span>
                      </div>
                    ) : (
                      <div className="bg-slate-100 text-slate-500 text-2xs font-mono text-center p-2 rounded-xl border border-slate-200">
                        Admin Mode: Sourcing Disabled
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredProducts.length === 0 && (
            <div className="col-span-full py-16 text-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50">
              <span className="text-3xl">🏗️</span>
              <p className="font-display font-bold text-slate-800 mt-4 text-base">No Matching Materials Found</p>
              <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                No specifications match "{searchQuery}" under "{activeTab}". Try clearing your search filters to find products.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveTab("All");
                }}
                className="mt-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold font-display text-xs px-4 py-2 rounded-xl cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
