export interface Product {
  id: string;
  name: string;
  category: "Cement" | "Paint" | "Steel Media";
  price: number;
  description: string;
  items?: string[];
  imageUrl?: string;
  createdBy: "Admin" | "Reseller";
  createdByName?: string;
}

export interface RFQRequest {
  id: string;
  entityName: string;
  taxId: string;
  address: string;
  requirements: string;
  timeline: string;
  status: "Pending" | "Under Review" | "Approved" | "Declined";
  date: string;
  category: string;
}

export interface Reseller {
  id: string;
  name: string;
  subdomain: string;
  plan: string;
  joinedDate: string;
  storageUsed: string;
}

export type ActiveRole = "Customer" | "Reseller" | "Admin";

export interface CartItem {
  product: Product;
  quantity: number;
}
