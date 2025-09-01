
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useProductStore } from "@/lib/store";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { StockLevelsChart } from "@/components/dashboard/stock-levels-chart";
import { PageHeader } from "@/components/common/page-header";
import { ArrowLeft, Edit, Trash2, Truck, Bot } from "lucide-react";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";
import {
  generateRestockSuggestions,
  type GenerateRestockSuggestionsOutput,
} from "@/ai/flows/generate-restock-suggestions";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { getProductById } = useProductStore();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [suggestion, setSuggestion] = useState<GenerateRestockSuggestionsOutput[0] | null>(null);
  const [isLoadingSuggestion, setIsLoadingSuggestion] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (id) {
      const currentProduct = getProductById(id);
      setProduct(currentProduct);

      if (currentProduct) {
        const fetchSuggestion = async () => {
          setIsLoadingSuggestion(true);
          try {
            const result = await generateRestockSuggestions({
              products: [
                {
                  productId: currentProduct.id,
                  productName: currentProduct.name,
                  currentStock: currentProduct.stock,
                  restockThreshold: currentProduct.threshold,
                  salesData:
                    currentProduct.salesData?.map((d) => ({
                      month: d.month,
                      sales: d.sales,
                    })) || [],
                },
              ],
            });
            if (result && result.length > 0) {
              setSuggestion(result[0]);
            }
          } catch (error) {
            console.error("Failed to fetch suggestion:", error);
            toast({
              variant: "destructive",
              title: "Error",
              description: "Could not fetch AI suggestion.",
            });
          } finally {
            setIsLoadingSuggestion(false);
          }
        };
        fetchSuggestion();
      }
    }
  }, [id, getProductById, toast]);

  if (!product) {
    return (
      <div className="flex justify-center items-center h-64">
        <Bot className="h-12 w-12 animate-spin text-primary" />
        <p className="ml-4 text-muted-foreground">Loading product...</p>
      </div>
    );
  }

  const getExpiryStatus = (expiryDate: string) => {
    const now = new Date();
    const expiry = new Date(expiryDate);
    const daysUntilExpiry = Math.ceil(
      (expiry.getTime() - now.getTime()) / (1000 * 3600 * 24)
    );

    if (daysUntilExpiry < 0)
      return {
        status: "Expired",
        days: daysUntilExpiry,
        variant: "destructive" as const,
        isDiscounted: false,
      };
    if (daysUntilExpiry <= 30)
      return {
        status: "Expires Soon",
        days: daysUntilExpiry,
        variant: "default" as const,
        className: "bg-amber-100 text-amber-800",
        isDiscounted: true,
      };
    return {
      status: "OK",
      days: daysUntilExpiry,
      variant: "secondary" as const,
      isDiscounted: false,
    };
  };

  const expiryInfo = getExpiryStatus(product.expiryDate);
  const discountedPrice = expiryInfo.isDiscounted
    ? product.unitPrice * 0.8
    : null;

  return (
    <>
      <PageHeader title={product.name} description={`SKU: ${product.sku}`}>
        <Button variant="outline" asChild>
          <Link href="/all-products">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>
        </Button>
        <Button>
          <Edit className="mr-2 h-4 w-4" /> Edit
        </Button>
      </PageHeader>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Product Details</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="font-semibold text-lg">{product.name}</div>
                <div className="text-muted-foreground">
                  Category: {product.category}
                </div>
                <div className="text-muted-foreground">
                  Supplier: {product.supplier}
                </div>
                <Separator />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Stock</div>
                    <div className="font-bold text-2xl">{product.stock}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">
                      Threshold
                    </div>
                    <div className="font-bold text-2xl">
                      {product.threshold}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">
                      Unit Price
                    </div>
                    <div className="font-bold text-2xl">
                      {discountedPrice ? (
                        <div className="flex items-baseline gap-2">
                          <span className="text-red-500">
                            Rs.{discountedPrice.toFixed(2)}
                          </span>
                          <span className="text-base text-muted-foreground line-through">
                            Rs.{product.unitPrice.toFixed(2)}
                          </span>
                        </div>
                      ) : (
                        <span>Rs.{product.unitPrice.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Expiry</div>
                    <div className="font-bold text-xl">
                      {new Date(product.expiryDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm">Status:</span>
                  <Badge
                    variant={expiryInfo.variant}
                    className={expiryInfo.className}
                  >
                    {expiryInfo.status}
                    {expiryInfo.status !== "OK" && ` (in ${expiryInfo.days} days)`}
                  </Badge>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="destructive" size="sm">
                <Trash2 className="mr-2 h-4 w-4" /> Delete Product
              </Button>
            </CardFooter>
          </Card>
          <StockLevelsChart />
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Restock Suggestion</CardTitle>
              <CardDescription>
                AI-powered suggestions to optimize your inventory.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {isLoadingSuggestion ? (
                <div className="flex flex-col items-center justify-center text-center py-8 text-muted-foreground">
                  <Bot className="h-10 w-10 animate-spin text-primary" />
                  <p className="mt-4 text-sm">
                    Generating AI suggestion...
                  </p>
                </div>
              ) : suggestion ? (
                <>
                  <p className="text-sm text-muted-foreground">
                    {suggestion.reason}
                  </p>
                  {suggestion.suggestedRestockQuantity > 0 ? (
                    <div className="p-4 bg-muted rounded-lg text-center">
                      <div className="text-sm text-muted-foreground">
                        Suggested Quantity
                      </div>
                      <div className="text-4xl font-bold text-primary">
                        {suggestion.suggestedRestockQuantity}
                      </div>
                    </div>
                  ) : (
                     <div className="p-4 bg-muted rounded-lg text-center">
                        <p className="text-sm font-medium">No restock needed at this time.</p>
                     </div>
                  )}
                </>
              ) : (
                <p className="text-sm text-center text-muted-foreground py-8">
                  Could not generate a suggestion.
                </p>
              )}
            </CardContent>
            <CardFooter>
              <Button className="w-full" disabled={isLoadingSuggestion || !suggestion || suggestion.suggestedRestockQuantity === 0}>
                <Truck className="mr-2 h-4 w-4" />
                Create Reorder
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </>
  );
}
