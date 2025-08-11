"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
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
} from "@/components/ui/chart";
import { stockLevelData } from "@/lib/mock-data";
import type { ChartConfig } from "@/components/ui/chart";

const chartConfig = {
  stock: {
    label: "Stock",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export function StockLevelsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Stock Levels</CardTitle>
        <CardDescription>Overall stock levels for the last 14 days.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <AreaChart
            data={stockLevelData}
            margin={{ top: 5, right: 20, left: -10, bottom: 0 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            />
            <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                domain={['dataMin - 100', 'dataMax + 100']}
             />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <defs>
              <linearGradient id="fillStock" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-stock)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--color-stock)" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <Area
              dataKey="stock"
              type="natural"
              fill="url(#fillStock)"
              fillOpacity={0.4}
              stroke="var(--color-stock)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
