import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, ArrowRight, ShieldCheck, Mail, X, Sparkles, Building2 } from "lucide-react";
import { Reseller } from "../types";

interface Plan {
  name: string;
  price: string;
  products: string;
  storage: string;
  badge?: string;
  color: string;
}

interface ResellerPlansSectionProps {
  onAddReseller: (reseller: Omit<Reseller, "id" | "joinedDate" | "storageUsed">) => void;
}

export default function ResellerPlansSection({
  onAddReseller,
}: ResellerPlansSectionProps) {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [agencyName, setAgencyName] = useState("");
  const [domainPrefix, setDomainPrefix] = useState("");
  const [successAnimation, setSuccessAnimation] = useState(false);

  const resellerPlans: Plan[] = [
    {
      name: "Starter Plan",
      price: "Included Node",
      products: "100 Products",
      storage: "10 Tons Queue Capacity",
      color: "border-slate-800 focus:ring-slate-500 text-slate-400 bg-slate-950/40",
    },
    {
      name: "Business Plan",
      price: "Licensed Allocation",
      products: "10,000 Products",
      storage: "50 Tons Queue Capacity",
      badge: "Most Popular",
      color: "border-blue-500/50 text-blue-400 bg-blue-950/30",
    },
    {
      name: "Enterprise Plan",
      price: "Silo Node Integration",
      products: "Unlimited Products",
      storage: "200 Tons Queue Capacity",
      badge: "Recommended for Mills",
      color: "border-purple-500/50 text-purple-400 bg-purple-950/30",
    },
  ];

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agencyName || !domainPrefix || !selectedPlan) return;

    // Dispatch back up to main database
    onAddReseller({
      name: agencyName,
      subdomain: `${domainPrefix.toLowerCase().trim().replace(/\s+/g, "-")}.buildcoresupply.com`,
      plan: selectedPlan.name,
    });

    setSuccessAnimation(true);
    setTimeout(() => {
      setSuccessAnimation(false);
      setSelectedPlan(null);
      setAgencyName("");
      setDomainPrefix("");
    }, 4000);
  };

  return (
    <section id="reseller-plans" className="py-24 bg-slate-950 text-white relative overflow-hidden scroll-mt-10">
      {/* Background radial spotlights */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.06),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-3xs font-mono font-bold uppercase tracking-widest text-blue-400 bg-blue-950/40 border border-blue-900/40 px-3 py-1.5 rounded-full inline-block">
            Connected Resellers Program
          </span>
          <h3 className="text-4xl md:text-5xl font-extrabold font-display tracking-tight text-white">
            Reseller Subscription Plans
          </h3>
          <p className="text-lg text-slate-400 font-sans leading-relaxed">
            Configure, brand, and control your own local B2B construction material reseller node. Seamlessly upload inventory, adjust retail prices, and access local storage capacity databases.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {resellerPlans.map((plan) => {
            const isFeatured = plan.badge !== undefined;
            return (
              <div
                key={plan.name}
                className={`bg-slate-900/60 border rounded-3xl p-8 md:p-10 shadow-2xl flex flex-col justify-between relative transition-all duration-300 hover:translate-y-[-4px] overflow-hidden ${
                  isFeatured ? "border-blue-500/40" : "border-slate-800"
                }`}
              >
                {/* Decorative spotlight inside featured cards */}
                {isFeatured && (
                  <div className="absolute -top-12 -right-12 w-28 h-28 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
                )}

                <div>
                  {/* Badge */}
                  {plan.badge && (
                    <span className="absolute top-4 right-4 bg-blue-600/25 border border-blue-500/30 text-blue-300 text-4xs font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                      {plan.badge}
                    </span>
                  )}

                  <h4 className="text-2xl font-extrabold font-display text-white mb-2">
                    {plan.name}
                  </h4>
                  <p className="text-2xl lg:text-3xl font-extrabold font-display text-blue-400 tracking-tight py-4">
                    {plan.price}
                  </p>

                  <ul className="space-y-4 text-sm text-slate-300 font-sans mb-10 pt-6 border-t border-slate-800">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>{plan.products} Capacity limit</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>{plan.storage} partition space</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>Bulk material upload tool suite</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>Reseller Dashboard Admin Access</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>Real-time supply chain sync</span>
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => setSelectedPlan(plan)}
                  className="w-full text-center bg-blue-600 hover:bg-blue-500 text-white px-6 py-3.5 rounded-2xl text-xs font-bold font-display cursor-pointer transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
                >
                  <span>Initialize {plan.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Dynamic Partner Registration Modal Overlay */}
        <AnimatePresence>
          {selectedPlan && (
            <>
              {/* Slate Backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPlan(null)}
                className="fixed inset-0 bg-black z-50 pointer-events-auto"
              />

              {/* Centered Modal Board */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                className="fixed inset-0 m-auto max-w-lg h-fit bg-slate-900 border border-slate-800 text-white rounded-3xl p-8 z-50 shadow-2xl space-y-6 overflow-hidden"
              >
                {/* Close Button icon */}
                <button
                  onClick={() => setSelectedPlan(null)}
                  className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                {successAnimation ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/30 text-emerald-400 flex items-center justify-center text-2xl mx-auto shadow-lg shadow-emerald-500/5">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xl font-bold font-display text-white">Reseller Pipeline Authorized!</h4>
                      <p className="text-xs text-slate-300 max-w-sm mx-auto font-sans leading-relaxed">
                        Your reseller entity <strong>{agencyName}</strong> has been assigned to subdomain endpoint: <strong className="text-blue-400 font-mono block mt-1">{domainPrefix.toLowerCase()}.buildcoresupply.com</strong>
                      </p>
                    </div>
                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-4xs font-mono text-slate-400 max-w-xs mx-auto">
                      Assigned allocation: {selectedPlan.storage}
                    </div>
                    <p className="text-xs text-slate-400">Loading control dashboard variables...</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleRegister} className="space-y-5">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-blue-400" />
                        <h4 className="text-xl font-extrabold font-display">Reseller Integration Node</h4>
                      </div>
                      <p className="text-xs text-slate-400 font-sans">
                        You are configuring authorization parameters for the <strong>{selectedPlan.name}</strong> with standard allocation tier: <strong>{selectedPlan.price}</strong>.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* Name input */}
                      <div>
                        <label className="block text-4xs font-mono uppercase font-bold text-slate-400 mb-1.5">Agency / Reseller Corporation name</label>
                        <div className="relative">
                          <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                          <input
                            type="text"
                            required
                            placeholder="e.g. Asia Sourcing Hub LLC"
                            value={agencyName}
                            onChange={(e) => setAgencyName(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder-slate-650"
                          />
                        </div>
                      </div>

                      {/* Subdomain Input */}
                      <div>
                        <label className="block text-4xs font-mono uppercase font-bold text-slate-400 mb-1.5">Configure Custom Agency Subdomain</label>
                        <div className="flex bg-slate-950 rounded-xl border border-slate-800 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                          <input
                            type="text"
                            required
                            placeholder="e.g. asiahub"
                            value={domainPrefix}
                            onChange={(e) => setDomainPrefix(e.target.value.replace(/[^a-zA-Z0-9-]/g, ""))}
                            className="flex-1 px-4 py-3 bg-transparent text-xs text-white outline-none border-0 placeholder-slate-650"
                          />
                          <span className="bg-slate-900 border-l border-slate-800 px-4 py-3 text-xs font-mono text-slate-400 select-none flex items-center justify-center">
                            .buildcoresupply.com
                          </span>
                        </div>
                        <p className="text-4xs font-mono text-slate-500 mt-1.5 leading-none">
                          * Subdomain endpoints map directly to virtual multi-tenant files.
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedPlan(null)}
                        className="flex-1 border border-slate-850 hover:bg-slate-800 text-slate-300 py-3 rounded-xl text-xs font-bold font-display cursor-pointer"
                      >
                        Abort Configuration
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl text-xs font-bold font-display cursor-pointer flex items-center justify-center gap-1 bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-500/10"
                      >
                        <Check className="w-4 h-4" />
                        <span>Activate Node Licensing</span>
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
