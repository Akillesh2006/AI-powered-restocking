
"use client";

import { useEffect, useState } from "react";
import { useProductStore } from "@/lib/store";
import { PageHeader } from "@/components/common/page-header";
import {
  demandForecast,
  type DemandForecastOutput,
} from "@/ai/flows/demand-forecast-flow";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader, Bot, ShoppingCart } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Suggestion extends DemandForecastOutput {
  productId: string;
  productName: string;
  currentStock: number;
  supplier: string;
}

export default function AiRestockPage() {
  const { products } = useProductStore();
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const getSuggestions = async () => {
      setIsLoading(true);
      const lowStockProducts = products.filter(
        (p) => p.stock > 0 && p.stock <= p.threshold
      );

      if (lowStockProducts.length === 0) {
        setIsLoading(false);
        return;
      }

      try {
        const suggestionPromises = lowStockProducts.map(async (product) => {
          const forecast = await demandForecast(product);
          return {
            ...forecast,
            productId: product.id,
            productName: product.name,
            currentStock: product.stock,
            supplier: product.supplier,
          };
        });

        const settledSuggestions = await Promise.allSettled(suggestionPromises);
        
        const successfulSuggestions = settledSuggestions
            .filter(result => result.status === 'fulfilled' && result.value.quantity > 0)
            .map(result => (result as PromiseFulfilledResult<Suggestion>).value);

        setSuggestions(successfulSuggestions);

      } catch (error) {
        console.error("Error generating restock suggestions:", error);
        toast({
          variant: "destructive",
          title: "AI Suggestions Failed",
          description: "Could not generate restock suggestions.",
        });
      } finally {
        setIsLoading(false);
      }
    };

    getSuggestions();
  }, [products, toast]);

  const handleOrder = (suggestion: Suggestion) => {
    toast({
      title: "Order Placed!",
      description: `Ordered ${suggestion.quantity} units of ${suggestion.productName} from ${suggestion.supplier}.`,
    });
  };

  return (
    <>
      <PageHeader
        title="AI-Powered Restocking"
        description="Automatically generate and place orders for low-stock products based on AI predictions."
      />
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-4 text-muted-foreground">Generating AI suggestions...</p>
        </div>
      ) : suggestions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suggestions.map((suggestion) => (
            <Card key={suggestion.productId}>
              <CardHeader>
                <CardTitle>{suggestion.productName}</CardTitle>
                <CardDescription>Supplier: {suggestion.supplier}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="flex justify-between items-baseline">
                    <p className="text-sm text-muted-foreground">Current Stock</p>
                    <p className="font-bold">{suggestion.currentStock} units</p>
                 </div>
                 <div className="flex justify-between items-baseline">
                    <p className="text-sm text-muted-foreground">Predicted Demand (30d)</p>
                    <p className="font-bold">{suggestion.demand} units</p>
                 </div>
                 <div className="text-center bg-muted/50 p-4 rounded-md">
                    <p className="text-sm font-semibold text-muted-foreground">Suggested to Order</p>
                    <p className="text-4xl font-bold text-primary">{suggestion.quantity}</p>
                    <p className="text-xs text-muted-foreground">units</p>
                 </div>
                 <div className="text-xs text-muted-foreground pt-2">
                    <Bot size={14} className="inline-block mr-1" />
                    <span className="font-semibold">AI Reasoning:</span> {suggestion.reasoning}
                 </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" onClick={() => handleOrder(suggestion)}>
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Order from Supplier
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-center p-12">
            <CardHeader>
                <Bot size={48} className="mx-auto text-muted-foreground" />
                <CardTitle className="mt-4">All Good!</CardTitle>
                <CardDescription className="mt-2">
                    There are no products that require restocking at the moment.
                </CardDescription>
            </CardHeader>
        </Card>
      )}
    </>
  );
}
