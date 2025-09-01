// src/components/dashboard/product-charts.tsx
"use client";

import * as React from "react";
import { Bar, ComposedChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Line } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
  } from "@/components/ui/tabs"
import { useProductStore } from "@/lib/store";
import type { ChartConfig } from "@/components/ui/chart";
import { StockLevelsChart } from "./stock-levels-chart";

const chartConfig = {
  stock: {
    label: "Stock",
    color: "hsl(var(--chart-1))",
  },
  sales: {
    label: "Sales",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export function ProductCharts() {
  const products = useProductStore((state) => state.products);

  const categories = Array.from(new Set(products.map(p => p.category)));

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
    <Card>
      <CardHeader>
        <CardTitle>Product Performance</CardTitle>
        <CardDescription>Stock vs. Sales for each product, organized by category.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={categories[0]}>
          <TabsList>
            {categories.map(category => (
                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
            ))}
          </TabsList>
          {categories.map(category => (
            <TabsContent key={category} value={category}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
                    {products.filter(p => p.category === category).map(product => (
                        <div key={product.id} className="p-4 border rounded-lg">
                            <h3 className="font-semibold mb-2">{product.name}</h3>
                            <ChartContainer config={chartConfig} className="h-[200px] w-full">
                                <ComposedChart data={product.salesData}>
                                    <CartesianGrid vertical={false} />
                                    <XAxis
                                        dataKey="month"
                                        tickLine={false}
                                        axisLine={false}
                                        tickMargin={8}
                                    />
                                    <YAxis
                                        yAxisId="left"
                                        orientation="left"
                                        tickLine={false}
                                        axisLine={false}
                                        tickMargin={8}
                                        domain={[0, 'dataMax + 20']}
                                    />
                                     <YAxis
                                        yAxisId="right"
                                        orientation="right"
                                        tickLine={false}
                                        axisLine={false}
                                        tickMargin={8}
                                        domain={[0, 'dataMax + 50']}
                                    />
                                    <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                                    <ChartLegend content={<ChartLegendContent />} />
                                    <Bar dataKey="sales" fill="var(--color-sales)" radius={4} yAxisId="left" />
                                    <Line type="monotone" dataKey="stock" stroke="var(--color-stock)" yAxisId="right" />
                                </ComposedChart>
                            </ChartContainer>
                        </div>
                    ))}
                </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
    <StockLevelsChart />
    </div>
  );
}
