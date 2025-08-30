"use client";

import { useState } from "react";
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
  const [isLoading, setIsLoading] = useState(false);

  const lowStockProducts = products.filter(
    (p) => p.stock <= p.threshold && p.stock > 0
  );

  const handleGetSuggestions = async () => {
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
      setSuggestions(result.map(s => ({ ...s, status: 'pending' })));
    } catch (error) {
      console.error("Failed to get suggestions:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not load AI suggestions at this time.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlaceOrder = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    const suggestion = suggestions.find(s => s.productId === productId);
    
    setSuggestions(prev => prev.map(s => s.productId === productId ? { ...s, status: 'ordered' } : s));

    toast({
      title: "Order Placed!",
      description: `An order for ${suggestion?.suggestedRestockQuantity} units of ${product?.name} has been sent to the supplier.`,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Low Stock Items</CardTitle>
        <CardDescription>
          These products are below their restock threshold. Generate AI
          suggestions to determine the optimal order quantity.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {lowStockProducts.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Current Stock</TableHead>
                <TableHead>Threshold</TableHead>
                <TableHead>Supplier</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lowStockProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>
                    <Badge variant="destructive">{product.stock}</Badge>
                  </TableCell>
                  <TableCell>{product.threshold}</TableCell>
                  <TableCell>{product.supplier}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <p>No products are currently low on stock.</p>
          </div>
        )}
      </CardContent>
      {lowStockProducts.length > 0 && (
        <CardFooter className="flex-col items-start gap-4">
          <Button onClick={handleGetSuggestions} disabled={isLoading}>
            <Bot className="mr-2 h-4 w-4" />
            {isLoading ? "Generating Suggestions..." : "Get AI Suggestions"}
          </Button>

          {suggestions.length > 0 && (
            <div className="w-full space-y-4">
              <h3 className="text-lg font-semibold">
                AI Restock Recommendations
              </h3>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Suggestion</TableHead>
                      <TableHead className="text-right">Action</TableHead>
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
                                Order{" "}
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
                                <Button
                                size="sm"
                                onClick={() => handlePlaceOrder(suggestion.productId)}
                                disabled={isOrdered}
                                >
                                <Send className="mr-2 h-4 w-4" />
                                Place Order
                                </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
