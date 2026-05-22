import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldAlert, Database, PlusCircle, Check, X, Server, Files, Users, HardDrive, Terminal, Layers } from "lucide-react";
import { Product, RFQRequest, Reseller } from "../types";

interface AdminSectionProps {
  products: Product[];
  rfqs: RFQRequest[];
  resellers: Reseller[];
  onUploadProduct: (product: Omit<Product, "id" | "createdBy">) => void;
  onUpdateRFQStatus: (id: string, status: "Approved" | "Declined") => void;
  onDeleteReseller: (id: string) => void;
}

export default function AdminSection({
  products,
  rfqs,
  resellers,
  onUploadProduct,
  onUpdateRFQStatus,
  onDeleteReseller,
}: AdminSectionProps) {
  // Local form state
  const [productName, setProductName] = useState("");
  const [productCategory, setProductCategory] = useState<"Cement" | "Paint" | "Steel Media">("Cement");
  const [productPrice, setProductPrice] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState(false);

  // Terminal log state for Private Server Simulation
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "[SYS] BuildCore Local Server initialized on local node Host",
    "[DB] Synced 3 operational reseller partitions",
    "[SEC] JWT Auth encryption layer active (AES-256)",
    "[SYS] Sourcing pipeline ready for incoming queries"
  ]);

  const handleTerminalCommand = () => {
    const commands = [
      "[DB] Querying reseller limits: Apex Builders Co-op (Checked: Ok)",
      "[SEC] Audit logging sequence initiated... 0 warnings found",
      "[NET] Port 3000 ingress traffic nominal, CDN routing intact",
      "[SYS] Clean sweep: Garbage collector recovered 5.2 MB cluster ram",
      "[SYS] Synchronizing global inventory with reseller subchains",
    ];
    const randomCommand = commands[Math.floor(Math.random() * commands.length)];
    setTerminalLogs(prev => [...prev.slice(-3), randomCommand]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!productName || !productPrice || !productDescription) {
      setFormError("Please enter product specifications, unit weight/allocation, and descriptions before publishing.");
      return;
    }

    const priceNum = parseFloat(productPrice);
    if (isNaN(priceNum) || priceNum <= 0) {
      setFormError("Standard B2B product packaging allocation size must be a valid positive number.");
      return;
    }

    // Call callback to store in shared list
    onUploadProduct({
      name: productName,
      category: productCategory,
      price: priceNum,
      description: productDescription,
    });

    setFormSuccess(true);
    // Clear inputs
    setProductName("");
    setProductPrice("");
    setProductDescription("");

    setTimeout(() => {
      setFormSuccess(false);
    }, 3000);
  };

  // Stats calculation
  const totalProducts = products.length;
  const activeResellersCount = resellers.length;
  const pendingRFQsCount = rfqs.filter(r => r.status === "Pending" || r.status === "Under Review").length;
  const approvedRFQsCount = rfqs.filter(r => r.status === "Approved").length;

  return (
    <div className="py-24 bg-slate-55 border-t border-slate-200" id="admin-analytics">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Operations Center Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-slate-200">
          <div>
            <h3 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight flex items-center gap-2">
              <Database className="w-8 h-8 text-blue-600" />
              BuildCore Operations Control Terminal
            </h3>
            <p className="text-sm text-slate-500 font-sans mt-1">
              Main administrator dashboard overview of operational inventory databases, reseller branches, and project requests.
            </p>
          </div>
          <span className="bg-red-100 border border-red-200 text-red-700 px-4 py-1.5 rounded-full text-xs font-bold font-mono uppercase tracking-widest flex items-center gap-1.5 shrink-0 animate-pulse">
            <Server className="w-3.5 h-3.5" />
            ADMIN LEVEL ACCESS
          </span>
        </div>

        {/* Dynamic Metric bento boxes */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Activity Performance</h2>
              <h1 className="text-3xl font-extrabold text-slate-800 mt-1">Platform Overview</h1>
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">+12.4% Sourcing Activity</span>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="text-xs text-slate-500 font-medium font-sans">Total Products</p>
              <p className="text-2xl font-bold text-slate-800 font-mono mt-1">{totalProducts}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="text-xs text-slate-500 font-medium font-sans">Active Resellers</p>
              <p className="text-2xl font-bold text-slate-800 font-mono mt-1">{activeResellersCount}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="text-xs text-slate-500 font-medium font-sans">Pending RFQs</p>
              <p className="text-2xl font-bold text-slate-800 font-mono mt-1">{pendingRFQsCount}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="text-xs text-slate-500 font-medium font-sans">Approved RFQs</p>
              <p className="text-2xl font-bold text-slate-800 font-mono mt-1">{approvedRFQsCount}</p>
            </div>
          </div>
        </div>

        {/* Main interactive operational blocks */}
        <div className="grid lg:grid-cols-12 gap-10">
          
          {/* Section: Admin Product Upload (Form) */}
          <div className="lg:col-span-6 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col" id="admin-uploader">
            <div className="flex items-center gap-2.5 mb-6">
              <PlusCircle className="w-6 h-6 text-blue-600" />
              <h4 className="text-xl font-extrabold font-display text-slate-900">
                Upload New Product Specification
              </h4>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {formError && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-3xs font-mono flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {formSuccess && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-650" />
                  <span>Product compiled and synced to the client catalog successfully!</span>
                </div>
              )}

              <div>
                <label className="block text-4xs font-mono uppercase font-bold text-slate-400 mb-1.5">Product Name / Grade</label>
                <input
                  type="text"
                  placeholder="e.g. White Portland Fine Mesh Finish"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-sans outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-800 placeholder-slate-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-4xs font-mono uppercase font-bold text-slate-400 mb-1.5">Category Sourcing Tab</label>
                  <select
                    value={productCategory}
                    onChange={(e) => setProductCategory(e.target.value as any)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-sans outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-800 cursor-pointer"
                  >
                    <option value="Cement">Cement</option>
                    <option value="Paint">Paint</option>
                    <option value="Steel Media">Steel Media</option>
                  </select>
                </div>

                <div>
                  <label className="block text-4xs font-mono uppercase font-bold text-slate-400 mb-1.5">Allocation Unit Size (e.g. kg or tons)</label>
                  <input
                    type="number"
                    step="1"
                    placeholder="e.g. 50"
                    value={productPrice}
                    onChange={(e) => setProductPrice(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-sans outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-800 placeholder-slate-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-4xs font-mono uppercase font-bold text-slate-400 mb-1.5">Product Specs & Chemical Integrity Info</label>
                <textarea
                  placeholder="Chemical composition, tensile strength ratings, or chrome hardness ratios..."
                  value={productDescription}
                  rows={4}
                  onChange={(e) => setProductDescription(e.target.value)}
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-sans outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-800 placeholder-slate-400 leading-normal"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold font-display text-xs py-3.5 rounded-xl cursor-pointer shadow transition-all hover:scale-[1.01]"
              >
                Compile & Append Material Spec
              </button>
            </form>
          </div>

          {/* Section: Reseller Limits & Directory Admin */}
          <div className="lg:col-span-6 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-xl font-extrabold font-display text-slate-900 flex items-center gap-2">
                  <Users className="w-6 h-6 text-emerald-600" />
                  Wholesale Resellers Directory
                </h4>
                <span className="text-2xs font-mono text-slate-400">Total: {resellers.length}</span>
              </div>

              <div className="space-y-4">
                {resellers.map((reseller) => (
                  <div key={reseller.id} className="p-4 rounded-2xl border border-slate-150 bg-slate-50 flex justify-between items-center gap-4">
                    <div>
                      <h5 className="text-xs font-bold text-slate-800 font-display">{reseller.name}</h5>
                      <span className="text-4xs font-mono text-slate-400 block mt-0.5">{reseller.subdomain}</span>
                      <div className="flex gap-2 mt-2 items-center">
                        <span className="bg-emerald-50 text-emerald-800 text-4xs font-semibold px-1.5 py-0.5 rounded border border-emerald-100">
                          {reseller.plan}
                        </span>
                        <span className="bg-blue-50 text-blue-800 text-4xs font-mono px-1.5 py-0.5 rounded">
                          Allocation Used: {reseller.storageUsed}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => onDeleteReseller(reseller.id)}
                      className="text-rose-500 hover:text-white hover:bg-rose-600 p-1.5 rounded-lg border border-slate-200 hover:border-rose-600 text-3xs font-mono transition-colors cursor-pointer"
                    >
                      Evict Partner
                    </button>
                  </div>
                ))}

                {resellers.length === 0 && (
                  <p className="text-center text-xs text-slate-400 py-10 font-sans">No active resellers logged. Customers must subscribe via Reseller menu.</p>
                )}
              </div>
            </div>

            {/* Quota Limits reference card */}
            <div className="border border-slate-150 rounded-2xl p-4 mt-6 bg-slate-50/50">
              <h5 className="text-2xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">Connected Database Controls</h5>
              <ul className="text-3xs text-slate-500 space-y-1.5 font-sans leading-normal">
                <li>• **Approval Pipeline**: Subscribed partners are automatically mapped to subdomain virtual files.</li>
                <li>• **Queue Allocation**: Starter Plan accounts capped at 10 Tons; Business at 50 Tons; Enterprise at 200 Tons.</li>
                <li>• **Public Shared DB**: Any reseller uploaded material is dynamically shared with retail catalog lists for market penetration.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section: Pending Project RFQ Manager */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col" id="admin-rfqs">
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-100">
            <div>
              <h4 className="text-xl font-extrabold font-display text-slate-900 flex items-center gap-2">
                <Files className="w-6 h-6 text-amber-500" />
                Sourcing Logistics & RFQ Manager
              </h4>
            </div>
            <span className="bg-amber-100 border border-amber-200 text-amber-800 text-4xs font-mono font-bold px-2 py-0.5 rounded-full uppercase">
              Global Review Dashboard
            </span>
          </div>

          <div className="space-y-4">
            {rfqs.map((rfq) => (
              <div
                key={rfq.id}
                className={`p-6 rounded-2xl border transition-all ${
                  rfq.status === "Approved"
                    ? "border-emerald-200 bg-emerald-50/20"
                    : rfq.status === "Declined"
                    ? "border-rose-200 bg-rose-50/20"
                    : "border-slate-150 bg-slate-50"
                }`}
              >
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 font-display">{rfq.entityName}</span>
                      <span className="text-3xs font-mono px-1.5 py-0.5 rounded bg-slate-200/50 text-slate-600 uppercase">
                        {rfq.date}
                      </span>
                    </div>
                    <span className="text-4xs font-mono text-slate-400 block mt-1">Tax ID: {rfq.taxId} | Location Target: {rfq.address}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-4xs font-mono font-bold uppercase tracking-wider px-2 py-1 rounded ${
                      rfq.status === "Approved"
                        ? "bg-emerald-100 text-emerald-800"
                        : rfq.status === "Declined"
                        ? "bg-rose-100 text-rose-800"
                        : "bg-amber-100 text-amber-800 animate-pulse"
                    }`}>
                      {rfq.status}
                    </span>

                    {/* Quick validation actions */}
                    {rfq.status === "Pending" || rfq.status === "Under Review" ? (
                      <div className="flex gap-1">
                        <button
                          onClick={() => onUpdateRFQStatus(rfq.id, "Approved")}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white p-1 rounded-lg text-3xs font-semibold cursor-pointer"
                        >
                          Approve Fleet dispatch
                        </button>
                        <button
                          onClick={() => onUpdateRFQStatus(rfq.id, "Declined")}
                          className="border border-rose-300 hover:bg-rose-650 hover:text-white text-rose-700 p-1.5 rounded-lg text-3xs font-semibold cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="space-y-2 text-xs font-sans text-slate-600 leading-normal bg-white/70 p-4 rounded-xl border border-slate-100">
                  <p><strong>Required Sourcing Specifications:</strong> {rfq.requirements}</p>
                  <p><strong>Timeline Expected:</strong> {rfq.timeline}</p>
                </div>
              </div>
            ))}

            {rfqs.length === 0 && (
              <p className="text-center py-12 text-slate-400 text-xs">No project requests recorded in current pipeline.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
