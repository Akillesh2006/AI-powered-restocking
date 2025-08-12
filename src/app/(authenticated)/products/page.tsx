"use client";

import Link from "next/link";
import { PlusCircle, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/common/page-header";
import { ProductTable } from "@/components/products/product-table";
import { columns } from "@/components/products/columns";
import { useProductStore } from "@/lib/store";

export default function ProductsPage() {
  const products = useProductStore((state) => state.products);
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
      <ProductTable columns={columns} data={products} />
    </>
  );
}
