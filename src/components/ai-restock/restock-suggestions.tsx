
"use client";

import { useEffect, useState } from "react";
import { useProductStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AlertCircle, Bot, Check, Send, Truck } from "lucide-react";
import {
  generateRestockSuggestions,
  type GenerateRestockSuggestionsOutput,
} from "@/ai/flows/generate-restock-suggestions";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

type SuggestionWithStatus = GenerateRestockSuggestionsOutput[0] & {
  status: 'pending' | 'ordered';
};


export function RestockSuggestions() {
  const { products } = useProductStore();
  const { toast } = useToast();
  const [suggestions, setSuggestions] =
    useState<SuggestionWithStatus[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const lowStockProducts = products.filter(
    (p) => p.stock <= p.threshold && p.stock > 0
  );

  useEffect(() => {
    const handleAutomaticRestock = async () => {
      if (lowStockProducts.length === 0) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setSuggestions([]);
      try {
        const result = await generateRestockSuggestions({
          products: lowStockProducts.map((p) => ({
            productId: p.id,
            currentStock: p.stock,
            restockThreshold: p.threshold,
            predictedDemand: Math.floor(
              (p.salesData?.reduce((acc, s) => acc + s.sales, 0) || 0) /
                (p.salesData?.length || 1)
            ),
            expiryDate: p.expiryDate,
          })),
        });

        // Set initial suggestions as pending
        setSuggestions(result.map(s => ({ ...s, status: 'pending' })));

        // Automatically "place orders" and show toast for each
        result.forEach(suggestion => {
          const product = products.find((p) => p.id === suggestion.productId);
          toast({
            title: "Order Placed!",
            description: `An order for ${suggestion?.suggestedRestockQuantity} units of ${product?.name} has been sent to the supplier.`,
          });
        });
        
        // Update status to ordered
        setSuggestions(result.map(s => ({ ...s, status: 'ordered' })));

      } catch (error) {
        console.error("Failed to get suggestions:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not process automatic restocking at this time.",
        });
      } finally {
        setIsLoading(false);
      }
    };
    
    handleAutomaticRestock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  return (
    <Card>
      <CardHeader>
        <CardTitle>Automatic Restock Orders</CardTitle>
        <CardDescription>
            The system has automatically identified low-stock items, generated AI-powered restock suggestions, and placed orders with suppliers.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
             <div className="text-center py-12 text-muted-foreground">
                <Bot className="mx-auto h-12 w-12 animate-spin" />
                <p className="mt-4">Analyzing inventory and placing orders...</p>
            </div>
        ) : suggestions.length > 0 ? (
          <div className="w-full space-y-4">
              <h3 className="text-lg font-semibold">
                Placed Orders
              </h3>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Details</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {suggestions.map((suggestion) => {
                      const product = products.find(
                        (p) => p.id === suggestion.productId
                      );
                      const isOrdered = suggestion.status === 'ordered';
                      return (
                        <TableRow key={suggestion.productId}>
                          <TableCell className="font-medium">
                            {product?.name}
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col">
                               <span className="font-semibold">
                                Ordered{" "}
                                <span className="text-primary">
                                  {suggestion.suggestedRestockQuantity}
                                </span>{" "}
                                units
                              </span>
                              <p className="text-xs text-muted-foreground">
                                {suggestion.reason}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            {isOrdered ? (
                               <Badge variant="secondary" className="bg-green-100 text-green-800">
                                <Check className="mr-2 h-4 w-4" />
                                Ordered
                               </Badge>
                            ) : (
                               <Badge variant="outline">
                                Pending
                               </Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <Check className="mx-auto h-12 w-12 text-green-500" />
            <p className="mt-4">All products are adequately stocked. No orders needed at this time.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
