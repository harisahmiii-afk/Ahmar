import { motion } from "motion/react";
import { Users, Briefcase, Monitor } from "lucide-react";
import { ActiveRole } from "../types";

interface RoleSelectorProps {
  currentRole: ActiveRole;
  onChangeRole: (role: ActiveRole) => void;
}

export default function RoleSelector({
  currentRole,
  onChangeRole,
}: RoleSelectorProps) {
  const roles: { id: ActiveRole; label: string; icon: any; color: string; desc: string }[] = [
    {
      id: "Customer",
      label: "Customer Portal",
      icon: Users,
      color: "border-blue-500 text-blue-400 bg-blue-950/20",
      desc: "Retail catalog, shopping cart, and quick Project RFQ submittals."
    },
    {
      id: "Reseller",
      label: "Reseller Hub",
      icon: Briefcase,
      color: "border-emerald-500 text-emerald-400 bg-emerald-950/20",
      desc: "Wholesale discounted prices, bulk orders, and custom reseller plan limits."
    },
    {
      id: "Admin",
      label: "Admin Terminal",
      icon: Monitor,
      color: "border-amber-500 text-amber-400 bg-amber-950/20",
      desc: "Manage products, review clients' submitted RFQs, and monitor local terminal logs."
    }
  ];

  return (
    <div className="bg-slate-950 border-b border-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col">
          <span className="text-2xs font-mono font-bold tracking-widest text-[#94a3b8] uppercase">
            Interactive Prototype Controls
          </span>
          <span className="text-sm font-sans font-medium text-slate-300">
            Switch positions below to test different roles and synced databases:
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 w-full md:w-auto">
          {roles.map((r) => {
            const Icon = r.icon;
            const isSelected = currentRole === r.id;
            return (
              <button
                key={r.id}
                onClick={() => onChangeRole(r.id)}
                className={`relative px-4 py-2.5 rounded-xl border text-xs font-semibold flex flex-col md:flex-row items-center justify-center gap-2 cursor-pointer transition-all ${
                  isSelected
                    ? `${r.color} font-bold shadow-lg shadow-black/40`
                    : "border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeRoleGlow"
                    className="absolute inset-0 rounded-xl bg-white/[0.03] pointer-events-none"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon className={`w-4.5 h-4.5 ${isSelected ? "" : "opacity-75"}`} />
                <span className="font-display tracking-tight text-center sm:text-left">{r.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="bg-slate-900/40 border-t border-slate-900/60 px-6 py-2">
        <div className="max-w-7xl mx-auto">
          <p className="text-2xs font-mono text-[#94a3b8] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse inline-block" />
            <span className="text-white font-medium">{currentRole} View Active:</span>
            {roles.find(r => r.id === currentRole)?.desc}
          </p>
        </div>
      </div>
    </div>
  );
}
