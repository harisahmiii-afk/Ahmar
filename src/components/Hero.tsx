import { motion } from "motion/react";
import { Shield, ChevronRight, Truck, Database, FileText, CheckCircle2 } from "lucide-react";
import { ActiveRole } from "../types";

interface HeroProps {
  currentRole: ActiveRole;
  onScrollToSection: (id: string) => void;
  onChangeRole: (role: ActiveRole) => void;
}

export default function Hero({
  currentRole,
  onScrollToSection,
  onChangeRole,
}: HeroProps) {
  const getBannerText = () => {
    switch (currentRole) {
      case "Admin":
        return {
          super: "Central Operations System",
          title: "BuildCore Supply Control Terminal",
          desc: "Admin Portal: Overlook global database, manage real-time concrete, paint coatings & grinding steel ball pipelines, approve client RFQs and secure private local partitions.",
          primaryBtn: "Review Submitted RFQs",
          primarySec: "admin-rfqs",
          secondaryBtn: "Manage Live Products",
          secondarySec: "admin-uploader"
        };
      case "Reseller":
        return {
          super: "Authorized Reseller Platform",
          title: "Enterprise Wholesale Inventory & Logistics",
          desc: "Active Reseller Mode: You have unlocked wholesale cost optimization (20% flat discount) with connected databases. Dispatch bulk shipments directly to construction targets.",
          primaryBtn: "Browse Wholesale Items",
          primarySec: "catalog",
          secondaryBtn: "Examine Plan Details",
          secondarySec: "reseller-plans"
        };
      case "Customer":
      default:
        return {
          super: "Heavy Industrial Sourcing Engine",
          title: "Smart B2B Sourcing for Construction Elements",
          desc: "High-grade Cement, Premium Elastomeric Coatings, and High-Chrome Steel Grinding Media. Direct multi-site dispatch and specialized GPS heavy fleet routing.",
          primaryBtn: "Request Custom RFQ",
          primarySec: "procurement",
          secondaryBtn: "Browse Catalog",
          secondarySec: "catalog"
        };
    }
  };

  const content = getBannerText();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white py-24 border-b border-slate-900">
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(14,165,233,0.1),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Main Info */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider font-mono"
            >
              <Shield className="w-4 h-4" />
              <span>{content.super}</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-5.5xl font-extrabold font-display leading-[1.1] tracking-tight text-white mb-6"
            >
              {content.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed max-w-2xl mb-10"
            >
              {content.desc}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => onScrollToSection(content.primarySec)}
                className="bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-xl text-base font-bold font-display shadow-lg shadow-blue-500/10 hover:shadow-blue-500/30 transition-all cursor-pointer flex items-center gap-2 text-white"
              >
                <span>{content.primaryBtn}</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              {currentRole === "Customer" ? (
                <button
                  onClick={() => onChangeRole("Reseller")}
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 px-8 py-4 rounded-xl text-base font-bold font-display transition-all cursor-pointer flex items-center gap-2 text-white"
                >
                  <span>Reseller Portal</span>
                </button>
              ) : (
                <button
                  onClick={() => onScrollToSection(content.secondarySec)}
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 px-8 py-4 rounded-xl text-base font-bold font-display transition-all cursor-pointer flex items-center gap-2 text-white"
                >
                  <span>{content.secondaryBtn}</span>
                </button>
              )}
            </motion.div>
          </div>

          {/* Quick Stats Grid / Interactive visual panel on the right */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 }}
              className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl backdrop-blur-sm relative"
            >
              <div className="absolute top-4 right-4 text-slate-700 font-mono text-xs">
                Active Cluster ID: BC-SYS-05
              </div>
              <h3 className="text-lg font-bold font-display text-white mb-6 flex items-center gap-2">
                <Database className="w-5 h-5 text-blue-500" />
                Live Network Sourcing
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950/50 border border-slate-850">
                  <div className="h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-2xs font-mono text-[#94a3b8] uppercase leading-none">GPS Fleet Dispatch</p>
                    <p className="text-sm font-semibold text-slate-200 mt-1">Multi-site delivery optimization</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950/50 border border-slate-850">
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-2xs font-mono text-[#94a3b8] uppercase leading-none">Smart RFQ Matching</p>
                    <p className="text-sm font-semibold text-slate-200 mt-1">B2B direct quoting engine</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950/50 border border-slate-850">
                  <div className="h-10 w-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-2xs font-mono text-[#94a3b8] uppercase leading-none">Quality Verification</p>
                    <p className="text-sm font-semibold text-slate-200 mt-1">SGS & ASTM global standards certified</p>
                  </div>
                </div>
              </div>

              {/* Connected notice */}
              <div className="mt-6 pt-6 border-t border-slate-850 flex items-center justify-between text-2xs font-mono text-slate-500">
                <span>Database Synced: 100% Ok</span>
                <span>Response rate: ~1.2s</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
