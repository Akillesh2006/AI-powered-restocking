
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
import { ArrowLeft, Edit, Trash2, Truck, Bot, Package, TrendingUp, Lightbulb } from "lucide-react";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
// import { demandForecast, DemandForecastOutput } from "@/ai/flows/demand-forecast-flow";


export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { getProductById } = useProductStore();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const { toast } = useToast();

  // const [suggestion, setSuggestion] = useState<DemandForecastOutput | null>(null);
  const [loadingSuggestion, setLoadingSuggestion] = useState(false);

  useEffect(() => {
    if (id) {
      const currentProduct = getProductById(id);
      setProduct(currentProduct);
      
      // if (currentProduct) {
      //   setLoadingSuggestion(true);
      //   demandForecast(currentProduct)
      //     .then(setSuggestion)
      //     .catch(err => {
      //       console.error(err);
      //       toast({
      //         variant: 'destructive',
      //         title: 'Error generating suggestion',
      //         description: 'Could not generate AI restock suggestion.'
      //       });
      //     })
      //     .finally(() => setLoadingSuggestion(false));
      // }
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
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5" />
                AI Restock Suggestion
              </CardTitle>
              <CardDescription>
                AI-powered suggestions to optimize your inventory.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loadingSuggestion ? (
                <div className="space-y-4">
                  <Skeleton className="h-8 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-10 w-full" />
                </div>
              ) : (
                // suggestion ? (
                //   <div className="space-y-4">
                //     <div>
                //       <p className="text-sm text-muted-foreground">
                //         Based on the predicted demand of <span className="font-bold text-foreground">{suggestion.demand} units</span> for the next 30 days, we suggest restocking this item.
                //       </p>
                //     </div>
                //     <div className="p-4 bg-secondary/50 rounded-lg text-center">
                //       <p className="text-sm text-muted-foreground">Suggested Quantity</p>
                //       <p className="text-4xl font-bold text-primary">{suggestion.quantity}</p>
                //       <p className="text-xs text-muted-foreground">to reach optimal stock level of {suggestion.optimalStock} units.</p>
                //     </div>
                //     <div className="text-xs text-muted-foreground flex items-start gap-2 pt-2">
                //       <Lightbulb className="h-4 w-4 shrink-0 mt-0.5" />
                //       <span><span className="font-semibold">Reasoning:</span> {suggestion.reasoning}</span>
                //     </div>
                //   </div>
                // ) : 
                (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    AI suggestions are currently unavailable.
                  </p>
                )
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
