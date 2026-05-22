import { Product, Reseller, RFQRequest } from "./types";

export const INITIAL_PRODUCTS: Product[] = [
  // Cement Category
  {
    id: "cem-1",
    name: "OPC Cement (Ordinary Portland - Grade 53)",
    category: "Cement",
    price: 11.50,
    description: "High-grade ordinary portland cement suitable for high-durability reinforced concrete works, bridges, and structural elements.",
    createdBy: "Admin"
  },
  {
    id: "cem-2",
    name: "PPC Cement (Portland Pozzolana)",
    category: "Cement",
    price: 9.80,
    description: "Eco-friendly premium cement designed for general civil construction works, plastering, and masonry with superior finish.",
    createdBy: "Admin"
  },
  {
    id: "cem-3",
    name: "Premium White Cement (Super White)",
    category: "Cement",
    price: 15.20,
    description: "Aesthetic white portland cement perfect for terrazzo floor designs, architectural finishes, tile joints, and decorative molds.",
    createdBy: "Admin"
  },
  {
    id: "cem-4",
    name: "Industrial Bulk Delivery Cement",
    category: "Cement",
    price: 175.00,
    description: "Silo-ready bulk grade cement delivered via heavy tanker trucks direct to batching plants and major project sites.",
    createdBy: "Admin"
  },
  // Paint Category
  {
    id: "pnt-1",
    name: "Industrial Epoxy Anti-Corrosive Paint",
    category: "Paint",
    price: 45.00,
    description: "Heavy-duty epoxy coatings engineered specifically to prevent oxidation, chemical damage, and weathering on structural steel.",
    createdBy: "Admin"
  },
  {
    id: "pnt-2",
    name: "Waterproof Membranes & Elastomeric Coatings",
    category: "Paint",
    price: 38.50,
    description: "Liquid-applied high-elastic polymer coat that expands and contracts, sealing cracks and ensuring full foundation waterproofing.",
    createdBy: "Admin"
  },
  {
    id: "pnt-3",
    name: "High-Build Protective Acrylic Coatings",
    category: "Paint",
    price: 49.90,
    description: "UV-resistant, weatherproof facade coat that retains rich pigment and provides an extreme barriers against fungal growth.",
    createdBy: "Admin"
  },
  {
    id: "pnt-4",
    name: "Super-Adhesion Concrete Primers",
    category: "Paint",
    price: 24.50,
    description: "Deep-penetrating acrylic latex hybrid primer that prepares raw plaster walls or masonry structures for flawless coats.",
    createdBy: "Admin"
  },
  // Steel Media Category
  {
    id: "stl-1",
    name: "Grinding Steel Balls (Medium-Carbon Grade)",
    category: "Steel Media",
    price: 420.00,
    description: "Forged medium-carbon grinding spheres designed for optimal mineral processing wear-resistance and mill efficiency.",
    createdBy: "Admin"
  },
  {
    id: "stl-2",
    name: "Ultra Chrome Alloy Grinding Spheres",
    category: "Steel Media",
    price: 580.00,
    description: "High Chrome cast balls delivering supreme wear resistance in damp/corrosive environments (cement mills, power plant silos).",
    createdBy: "Admin"
  },
  {
    id: "stl-3",
    name: "Forged High-Hardness Steel Ball Media",
    category: "Steel Media",
    price: 495.00,
    description: "Heat-treated high-hardness steel spheres with exceptional core-to-surface hardness parity, reducing impact fractures.",
    createdBy: "Admin"
  },
  {
    id: "stl-4",
    name: "High-Efficiency Ball Mill Cylpebs Media",
    category: "Steel Media",
    price: 530.00,
    description: "Cylindrical steel grinding media presenting increased surface area per unit mass, boosting grinding ratios on fine silicas.",
    createdBy: "Admin"
  }
];

export const INITIAL_RESELLERS: Reseller[] = [
  {
    id: "res-1",
    name: "Apex Builders Co-op",
    subdomain: "apex.buildcoresupply.com",
    plan: "Enterprise Plan",
    joinedDate: "Feb 12, 2026",
    storageUsed: "42 Tons"
  },
  {
    id: "res-2",
    name: "Karachi Distributers Ltd",
    subdomain: "kdl.buildcoresupply.com",
    plan: "Business Plan",
    joinedDate: "Mar 05, 2026",
    storageUsed: "28 Tons"
  },
  {
    id: "res-3",
    name: "Indus Supply Hub",
    subdomain: "indushub.buildcoresupply.com",
    plan: "Starter Plan",
    joinedDate: "Apr 20, 2026",
    storageUsed: "2 Tons"
  }
];

export const INITIAL_RFQS: RFQRequest[] = [
  {
    id: "rfq-1",
    entityName: "Karachi Metro Expansion Project",
    taxId: "TRN-92038104-B",
    address: "Area 4, University Road Corridor, Karachi",
    requirements: "Need 200 Tons of Silo Bulk Delivery OPC Cement (Grade 53) and 20 Metric Tons of Grinding Steel Balls on recurring 15-day schedules.",
    timeline: "Ready to start June 2026, delivery completed within 6 months.",
    status: "Under Review",
    date: "May 18, 2026",
    category: "Cement / Steel Media"
  },
  {
    id: "rfq-2",
    entityName: "Oceanfront Commercial Highrise",
    taxId: "TRN-48592038-Z",
    address: "Clifton Block 4 Development Site, Karachi",
    requirements: "Requires 1,200 metric bags of Waterproof Elastomeric Coatings (Paints) and 500 bags of White Cement for facade and swimming pool sealing works.",
    timeline: "Aesthetic phase starts in July 2026. Needs immediate single-batch delivery.",
    status: "Pending",
    date: "May 20, 2026",
    category: "Paint / Cement"
  }
];
