"use client";

import * as React from 'react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Line, ComposedChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent
} from "@/components/ui/chart";
import { demandForecastData } from "@/lib/mock-data";
import type { ChartConfig } from "@/components/ui/chart";
import { Button } from '@/components/ui/button';
import { Lightbulb } from 'lucide-react';
import { explainForecast } from '@/ai/flows/explain-forecast';

const chartConfig = {
  Historical: {
    label: "Historical",
    color: "hsl(var(--muted-foreground))",
  },
  Forecast: {
    label: "Forecast",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export function DemandForecastChart() {
  const [explanation, setExplanation] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const handleExplain = async () => {
    setIsLoading(true);
    setExplanation('');
    try {
      const result = await explainForecast({
        productName: 'All Products',
        forecastData: JSON.stringify(demandForecastData.filter(d => d.type === 'Forecast')),
        historicalSalesData: JSON.stringify(demandForecastData.filter(d => d.type === 'Historical')),
      });
      setExplanation(result.explanation);
    } catch (error) {
      console.error('Failed to get explanation:', error);
      setExplanation('Could not load explanation at this time.');
    } finally {
      setIsLoading(false);
    }
  }


  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>AI Demand Forecast</CardTitle>
        <CardDescription>Historical demand vs. AI-powered forecast for the next 7 days.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <ComposedChart data={demandForecastData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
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
                <ChartLegend content={<ChartLegendContent />} />
                 <defs>
                    <linearGradient id="fillForecast" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-Forecast)" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="var(--color-Forecast)" stopOpacity={0.1} />
                    </linearGradient>
                    <linearGradient id="fillHistorical" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-Historical)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="var(--color-Historical)" stopOpacity={0.0} />
                    </linearGradient>
                </defs>
                <Area dataKey="stock" yAxisId={0} type="natural" fill="url(#fillHistorical)" stroke="var(--color-Historical)" stackId="a" name="Historical" />
                <Area dataKey="stock" yAxisId={0} type="natural" fill="url(#fillForecast)" stroke="var(--color-Forecast)" stackId="b" name="Forecast" />
            </ComposedChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4">
          <Button onClick={handleExplain} disabled={isLoading} size="sm">
            <Lightbulb className="mr-2 h-4 w-4" />
            {isLoading ? "Analyzing..." : "Explain This Forecast"}
          </Button>
          {explanation && (
            <div className="text-sm text-muted-foreground bg-muted p-3 rounded-md">
                <p>{explanation}</p>
            </div>
          )}
      </CardFooter>
    </Card>
  );
}
