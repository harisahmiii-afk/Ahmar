import { Mail, Phone, MapPin, ExternalLink, ArrowUp } from "lucide-react";

interface FooterProps {
  onScrollToSection: (id: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-12 border-t border-slate-800 scroll-mt-20" id="contact">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-10">
        
        {/* Brand Column */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-lg text-white">
              BC
            </div>
            <p className="text-lg font-bold font-display tracking-tight text-white">
              BuildCore <span className="text-blue-500 font-medium">Supply</span>
            </p>
          </div>
          <p className="text-sm text-slate-400 font-sans leading-relaxed max-w-sm">
            Reliable Industrial Supply Chain for Modern Construction Projects. Sourcing first-grade cement, paints, waterproof seals, and chrome forged grinding balls globally.
          </p>
        </div>

        {/* Navigation Quick Links Column */}
        <div className="md:col-span-3 space-y-4 text-left">
          <h4 className="text-xs font-mono uppercase tracking-wider text-[#94a3b8] font-bold">Quick Navigation</h4>
          <ul className="space-y-2 text-xs font-sans text-slate-400">
            <li>
              <button onClick={() => onScrollToSection("top")} className="hover:text-white transition-colors cursor-pointer text-left">
                Home Top
              </button>
            </li>
            <li>
              <button onClick={() => onScrollToSection("catalog")} className="hover:text-white transition-colors cursor-pointer text-left">
                Material Catalog
              </button>
            </li>
            <li>
              <button onClick={() => onScrollToSection("reseller-plans")} className="hover:text-white transition-colors cursor-pointer text-left">
                Reseller Licenses
              </button>
            </li>
            <li>
              <button onClick={() => onScrollToSection("features-grid")} className="hover:text-white transition-colors cursor-pointer text-left">
                System Features
              </button>
            </li>
          </ul>
        </div>

        {/* Contact credentials */}
        <div className="md:col-span-4 space-y-4 text-left">
          <h4 className="text-xs font-mono uppercase tracking-wider text-[#94a3b8] font-bold">Industrial Supply Division</h4>
          <div className="space-y-3 text-xs text-slate-400 font-sans">
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-500 shrink-0" />
              <a href="mailto:Buildcoresupply@yahoo.com" className="hover:text-white transition-colors">Buildcoresupply@yahoo.com</a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-500 shrink-0" />
              <a href="tel:+923255906861" className="hover:text-white transition-colors">+92 325-590-6861</a>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
              <span>Sourcing & Heavy Fleet Distribution Center</span>
            </p>
          </div>
        </div>

      </div>

      {/* Copy and Scroll Back Top */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-850 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500 font-mono text-3xs">
        <div>
          © 2026 BuildCore Supply. All Rights Reserved.
        </div>
        <button
          onClick={() => onScrollToSection("top")}
          className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
        >
          <span>Scroll To Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
