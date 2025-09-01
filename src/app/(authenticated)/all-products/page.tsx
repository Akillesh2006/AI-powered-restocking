"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/common/page-header";
import { Badge } from "@/components/ui/badge";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProductStore } from "@/lib/store";

export default function AllProductsPage() {
  const products = useProductStore((state) => state.products);
  const inStockProducts = products.filter((product) => product.stock > 0);

  const getStockStatus = (stock: number, threshold: number): "ok" | "low" | "out" => {
    if (stock === 0) return "out";
    if (stock <= threshold) return "low";
    return "ok";
  };
  
  const getStockStatusVariant = (stock: number, threshold: number) => {
    const status = getStockStatus(stock, threshold);
    if (status === "out") return "destructive";
    if (status === "low") return "default";
    return "secondary";
  };
  const getStockStatusLabel = (stock: number, threshold: number) => {
    const status = getStockStatus(stock, threshold);
    if (status === "out") return "Out of Stock";
    if (status === "low") return "Low Stock";
    return "In Stock";
  }

  const getDiscountedPrice = (expiryDate: string, unitPrice: number) => {
    const now = new Date();
    const expiry = new Date(expiryDate);
    const daysUntilExpiry = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 3600 * 24));

    if (daysUntilExpiry > 0 && daysUntilExpiry <= 30) {
      return unitPrice * 0.8; // 20% discount
    }
    return null;
  }


  return (
    <>
      <PageHeader
        title="All Products"
        description="A complete catalog of every product in your inventory."
      >
        <Button asChild>
          <Link href="/products/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Product
          </Link>
        </Button>
      </PageHeader>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {inStockProducts.map((product) => {
          const discountedPrice = getDiscountedPrice(product.expiryDate, product.unitPrice);
          return (
            <Card key={product.id}>
              <CardContent className="p-4 space-y-2">
                <Link href={`/products/${product.id}`} className="hover:underline">
                  <CardTitle className="text-base font-semibold leading-tight">{product.name}</CardTitle>
                </Link>
                <CardDescription className="text-xs">{product.category}</CardDescription>
                <div className="flex justify-between items-center pt-2">
                  <div className="text-lg font-bold">
                     {discountedPrice ? (
                        <div className="flex items-baseline gap-2">
                          <span className="text-red-500">Rs.{discountedPrice.toFixed(2)}</span>
                          <span className="text-sm text-muted-foreground line-through">Rs.{product.unitPrice.toFixed(2)}</span>
                        </div>
                      ) : (
                        <span>Rs.{product.unitPrice.toFixed(2)}</span>
                      )}
                  </div>
                  <Badge variant={getStockStatusVariant(product.stock, product.threshold)}>
                    {getStockStatusLabel(product.stock, product.threshold)}: {product.stock}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </>
  );
}
