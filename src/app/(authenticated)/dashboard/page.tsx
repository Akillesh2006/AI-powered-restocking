import Link from "next/link";
import { PlusCircle, QrCode, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/common/page-header";
import { OverviewCards } from "@/components/dashboard/overview-cards";
import { StockLevelsChart } from "@/components/dashboard/stock-levels-chart";
import { DemandForecastChart } from "@/components/dashboard/demand-forecast-chart";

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
        <Button asChild variant="outline" size="sm">
          <Link href="/scan">
            <QrCode className="mr-2 h-4 w-4" />
            Scan Item
          </Link>
        </Button>
        <Button variant="outline" size="sm">
          <Upload className="mr-2 h-4 w-4" />
          Export
        </Button>
      </PageHeader>

      <div className="space-y-6">
        <OverviewCards />
        <div className="grid gap-6 md:grid-cols-2">
          <StockLevelsChart />
          <DemandForecastChart />
        </div>
      </div>
    </>
  );
}
