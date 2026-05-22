import React, { useState } from "react";
import { motion } from "motion/react";
import { Send, FileText, CheckCircle2, ShieldAlert } from "lucide-react";
import { RFQRequest } from "../types";

interface ProcurementSectionProps {
  onSubmitRFQ: (rfq: Omit<RFQRequest, "id" | "status" | "date">) => void;
}

export default function ProcurementSection({
  onSubmitRFQ,
}: ProcurementSectionProps) {
  const [formData, setFormData] = useState({
    entityName: "",
    taxId: "",
    address: "",
    requirements: "",
    timeline: "",
    category: "Cement / Steel Media",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Simple validation
    if (!formData.entityName || !formData.taxId || !formData.address || !formData.requirements || !formData.timeline) {
      setErrorMsg("Please fill out all fields in the RFQ document to initialize verification.");
      return;
    }

    // Submit up to parent state
    onSubmitRFQ(formData);

    // Dynamic Success Visual Feedback
    setIsSuccess(true);
    setTimeout(() => {
      setFormData({
        entityName: "",
        taxId: "",
        address: "",
        requirements: "",
        timeline: "",
        category: "Cement / Steel Media",
      });
      setIsSuccess(false);
    }, 4000);
  };

  return (
    <section id="procurement" className="py-24 bg-slate-100 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header Block */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 border border-blue-200 text-blue-700 text-2xs font-bold uppercase tracking-wider font-mono rounded-full">
            <FileText className="w-3.5 h-3.5" />
            <span>Procurement Pipeline</span>
          </div>
          <h3 className="text-4xl font-extrabold font-display tracking-tight text-slate-900">
            Submit Project RFQ
          </h3>
          <p className="text-sm text-slate-600 max-w-xl mx-auto font-sans">
            Need high-volume cement, specialized coatings, or custom forged alloy steel balls? Fill in your corporate tax credentials and requirements below to alert logistics dispatchers.
          </p>
        </div>

        {/* Interactive Form Board */}
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden">
          {/* Decorative side color accent */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-500 via-blue-700 to-indigo-800" />

          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 space-y-6"
            >
              <div className="w-20 h-20 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto text-3xl shadow-lg">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl font-bold font-display text-slate-900">RFQ Transmitted Successfully</h4>
                <p className="text-sm text-slate-500 max-w-md mx-auto font-sans leading-relaxed">
                  Your procurement request has been lodged in our B2B pipeline database. Switch your view to <strong>"Admin Terminal"</strong> at the top to view and manage your live submission!
                </p>
              </div>
              <p className="text-xs font-mono text-emerald-600 bg-emerald-50 max-w-xs mx-auto py-2 rounded-xl border border-emerald-100">
                Secure Hash Token Generated: OK
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMsg && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-3 font-medium">
                  <ShieldAlert className="w-4.5 h-4.5 text-rose-600 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-3xs font-mono font-bold uppercase text-slate-500 mb-2">Corporate Entity Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Apex Engineering Corp Ltd"
                    value={formData.entityName}
                    onChange={(e) => setFormData({ ...formData, entityName: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-800 transition-all font-sans bg-slate-50 placeholder-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-3xs font-mono font-bold uppercase text-slate-500 mb-2">Tax Identification Number</label>
                  <input
                    type="text"
                    placeholder="e.g. NTN-920-321-81"
                    value={formData.taxId}
                    onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-800 transition-all font-sans bg-slate-50 placeholder-slate-400"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-3xs font-mono font-bold uppercase text-slate-500 mb-2">Primary Sourcing Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-800 transition-all font-sans bg-slate-50 cursor-pointer"
                  >
                    <option value="Cement Products Grid">Cement Products Bulk</option>
                    <option value="Paints & Coatings Coating">Paint & Coatings Spec</option>
                    <option value="Steel Grinding Balls">Steel Ball Media Mill</option>
                    <option value="Multi-Segment Procurement">Multi-Segment Mix Sourcing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-3xs font-mono font-bold uppercase text-slate-500 mb-2">Construction Site Address</label>
                  <input
                    type="text"
                    placeholder="e.g. Plot B-29, Industrial Zone South"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-800 transition-all font-sans bg-slate-50 placeholder-slate-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-3xs font-mono font-bold uppercase text-slate-500 mb-2">Material Sizing Requirements & Tonnage Spec</label>
                <textarea
                  placeholder="Provide deep descriptions: e.g. Requires 5,000 bags OPC Grade 53, or 50 tons of Chromium Grinding Balls on monthly recurring shipment timelines..."
                  value={formData.requirements}
                  rows={4}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  className="w-full p-4 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-800 transition-all font-sans bg-slate-50 placeholder-slate-400 leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-3xs font-mono font-bold uppercase text-slate-500 mb-2">Expected Logistics & Delivery Timeline</label>
                <textarea
                  placeholder="e.g. Deliveries must commence from early June 2026. Weekly heavy fleet supply rotation on Saturday mornings required."
                  value={formData.timeline}
                  rows={3}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="w-full p-4 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-800 transition-all font-sans bg-slate-50 placeholder-slate-400 leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-600 text-white font-bold font-display text-sm py-4 rounded-2xl cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-blue-700/10 transition-all hover:scale-[1.01]"
              >
                <Send className="w-4 h-4" />
                <span>Transmit Secure RFQ Document</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
