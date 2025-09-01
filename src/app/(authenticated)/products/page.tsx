"use client";

import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/common/page-header";
import { ProductTable } from "@/components/products/product-table";
import { columns } from "@/components/products/columns";
import { useProductStore } from "@/lib/store";

export default function ProductsPage() {
  const products = useProductStore((state) => state.products);

  const nonExpiredProducts = products.filter(product => {
    const now = new Date();
    const expiry = new Date(product.expiryDate);
    const daysUntilExpiry = (expiry.getTime() - now.getTime()) / (1000 * 3600 * 24);
    return daysUntilExpiry >= 0;
  });

  return (
    <>
      <PageHeader
        title="Expiry Tracker"
        description="Track and manage products nearing their expiration date."
      >
        <Button variant="outline">
          <Upload className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </PageHeader>
      <ProductTable columns={columns} data={nonExpiredProducts} />
    </>
  );
}
