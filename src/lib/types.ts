export type Product = {
  id: string;
  name: string;
  sku: string;
  stock: number;
  threshold: number;
  expiryDate: string;
  category: string;
  supplier: string;
  unitPrice: number;
  description?: string;
  salesData?: { month: string; sales: number; stock: number }[];
};

export type OverviewCard = {
  title: string;
  value: string;
  icon: React.ElementType;
  change?: string;
  changeType?: "increase" | "decrease";
};

export type NavItem = {
  href: string;
  label: string;
  icon: React.ElementType;
  children?: NavItem[];
};
