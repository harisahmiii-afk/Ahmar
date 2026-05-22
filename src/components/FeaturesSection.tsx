import { Shield, Truck, Settings, Share2, Compass, Cpu, HelpCircle } from "lucide-react";

export default function FeaturesSection() {
  const steps = [
    {
      title: "Retail Shopping Portal",
      desc: "Instant access to concrete aggregates, protective primers, and Chrome alloy balls with dynamic pricing tiers, complete custom checkout lists, and order tracking logs.",
      icon: Compass,
      color: "text-blue-500 bg-blue-50/50 border-blue-100",
    },
    {
      title: "Project Procurement Engine",
      desc: "Advanced commercial RFQ submittals allowing contractors to input corporate tax ID parameters and delivery schedules for fast logistics approvals.",
      icon: Cpu,
      color: "text-purple-500 bg-purple-50/50 border-purple-100",
    },
    {
      title: "Heavy Fleet Smart Logistics",
      desc: "Automated GPS heavy-duty bulk dispatch coordination, syncing loading bays directly with sites across coastal, industrial, and municipal targets.",
      icon: Truck,
      color: "text-amber-500 bg-amber-50/50 border-amber-100",
    },
  ];

  const comparativeFeatures = [
    {
      platform: "Customer Portal",
      desc: "For general contractors, concrete batching sites, and facility managers.",
      domain: "customer.buildcoresupply.com",
      list: [
        "Retail material catalog list",
        "Single-order shopping cart checkout",
        "Personalized client RFQ boards",
        "Public search and specs validation"
      ],
      theme: "border-slate-200 bg-white"
    },
    {
      platform: "Reseller Platform",
      desc: "For local construction supply chains, grinding mills, and distributors.",
      domain: "reseller.buildcoresupply.com",
      list: [
        "20% wholesale cost optimization terms",
        "Connected inventory synchronize",
        "Bulk product upload panel suite",
        "Dedicated priority sourcing quota queues"
      ],
      theme: "border-emerald-100 bg-emerald-50/30"
    }
  ];

  return (
    <div id="features-grid" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 space-y-24">
        
        {/* Core Capabilities */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-3xs font-mono font-bold uppercase tracking-widest text-slate-400 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full inline-block">
              Core Network Capabilities
            </span>
            <h3 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
              Customer Website Features & Systems
            </h3>
            <p className="text-sm text-slate-500 font-sans">
              Designed to connect raw material mills and manufacturing batch sites with structural execution grids seamlessly.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="p-8 rounded-3xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300"
                >
                  <div className={`p-3 rounded-2xl w-fit border ${step.color} mb-6`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold font-display text-slate-900 mb-3">{step.title}</h4>
                  <p className="text-xs text-slate-500 font-sans leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sync Mechanism block */}
        <div id="sync-architecture" className="p-8 md:p-12 rounded-3xl bg-slate-950 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3  py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-3xs font-bold uppercase tracking-widest font-mono rounded-full leading-none">
              <Share2 className="w-3 h-3" />
              <span>Synced Material Databases</span>
            </div>
            <h3 className="text-3xl font-extrabold font-display text-white tracking-tight">
              Connected Reseller Node Network
            </h3>
            <p className="text-sm text-slate-400 font-sans leading-relaxed">
              We operate a unified multi-tenant database layer. When an administrator publishes concrete updates on the Core Server, those specifications propagate instantly across all active resellers' subdomains. 
              Resellers can similarly add regional items that automatically list under specialized customer search tags.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12 text-left">
            {comparativeFeatures.map((feat) => {
              return (
                <div key={feat.platform} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 md:p-8">
                  <span className="text-xs font-bold text-slate-400 font-mono block mb-1">{feat.domain}</span>
                  <h4 className="text-xl font-bold text-white font-display mb-2">{feat.platform}</h4>
                  <p className="text-xs text-slate-400 font-sans mb-6 font-light leading-normal">{feat.desc}</p>
                  
                  <ul className="space-y-3 pt-6 border-t border-slate-850">
                    {feat.list.map(l => (
                      <li key={l} className="flex items-center gap-2.5 text-xs text-slate-300 font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        <span>{l}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
