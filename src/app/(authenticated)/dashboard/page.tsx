import Link from "next/link";
import { PlusCircle, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/common/page-header";
import { OverviewCards } from "@/components/dashboard/overview-cards";
import { ProductCharts } from "@/components/dashboard/product-charts";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Here's a snapshot of your inventory."
      >
        <Button asChild size="sm">
          <Link href="/products/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Product
          </Link>
        </Button>
        <Button variant="outline" size="sm">
          <Upload className="mr-2 h-4 w-4" />
          Export
        </Button>
      </PageHeader>

      <div className="space-y-6">
        <OverviewCards />
        <ProductCharts />
      </div>
    </>
  );
}
