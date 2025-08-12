"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import QRCode from "react-qr-code";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { UploadCloud, Download } from "lucide-react";
import React from "react";
import Image from "next/image";
import { products } from "@/lib/mock-data";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/types";

const productFormSchema = z.object({
  name: z.string().min(2, "Product name must be at least 2 characters."),
  sku: z.string().min(1, "SKU is required."),
  stock: z.coerce.number().int().positive("Stock must be a positive number."),
  threshold: z.coerce.number().int().positive("Threshold must be a positive number."),
  expiryDate: z.string().refine((val) => !isNaN(Date.parse(val)) && val, "Invalid date."),
  category: z.string().min(1, "Category is required."),
  supplier: z.string().optional(),
  unitPrice: z.coerce.number().positive("Price must be positive."),
  description: z.string().optional(),
});

type ProductFormValues = z.infer<typeof productFormSchema>;

export function ProductForm({
  initialData,
}: {
  initialData?: Partial<ProductFormValues> & { id?: string };
}) {
  const router = useRouter();
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: '',
      sku: '',
      stock: 0,
      threshold: 10,
      expiryDate: '',
      category: '',
      supplier: '',
      unitPrice: 0,
      description: '',
      ...initialData,
    },
  });

  const [qrValue, setQrValue] = React.useState<string | null>(initialData?.id ? JSON.stringify({ productId: initialData.id, expiryDate: initialData.expiryDate }) : null);

  function onSubmit(data: ProductFormValues) {
    const newId = `prod_${Math.random().toString(36).substr(2, 9)}`;
    const newProduct: Product = {
        id: initialData?.id || newId,
        imageUrl: 'https://placehold.co/100x100.png',
        ...data,
        description: data.description || '',
    };
    
    if (initialData?.id) {
        const productIndex = products.findIndex(p => p.id === initialData.id);
        if (productIndex !== -1) {
            products[productIndex] = newProduct;
        }
    } else {
        products.unshift(newProduct);
    }
    
    const qrPayload = {
        productId: newProduct.id,
        expiryDate: data.expiryDate,
    };
    setQrValue(JSON.stringify(qrPayload));
    
    // Redirect after a short delay to allow QR code to render if needed
    setTimeout(() => {
        router.push('/products');
        router.refresh();
    }, 500);
  }

  const downloadQR = () => {
    const svg = document.getElementById("product-qr-code");
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if(!ctx) return;
    const img = new window.Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = `${form.getValues("sku") || 'product'}-qrcode.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };
    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };


  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Product Details</CardTitle>
                <CardDescription>
                  Enter the main details for your product.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Product Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Amul Butter" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Describe the product..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Inventory</CardTitle>
                <CardDescription>
                  Manage stock levels and identification.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                    control={form.control}
                    name="sku"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>SKU (Stock Keeping Unit)</FormLabel>
                        <FormControl>
                            <Input placeholder="SKU-12345" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                     <FormField
                        control={form.control}
                        name="expiryDate"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Expiry Date</FormLabel>
                            <FormControl>
                                <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                 </div>
                 <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                    control={form.control}
                    name="stock"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Quantity in Stock</FormLabel>
                        <FormControl>
                            <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="threshold"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Restock Threshold</FormLabel>
                        <FormControl>
                            <Input type="number" {...field} />
                        </FormControl>
                        <FormDescription>
                            Get alerted when stock falls to this level.
                        </FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                 </div>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Organization</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="Dairy & Staples">Dairy & Staples</SelectItem>
                                    <SelectItem value="Snacks & Biscuits">Snacks & Biscuits</SelectItem>
                                    <SelectItem value="Beverages">Beverages</SelectItem>
                                    <SelectItem value="Personal Care">Personal Care</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="supplier"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Supplier (optional)</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g. Hindustan Unilever" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="unitPrice"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Unit Price (INR)</FormLabel>
                            <FormControl>
                                <Input type="number" step="0.01" placeholder="0.00" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Product Image</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="w-full border-2 border-dashed border-muted rounded-lg p-8 flex flex-col items-center justify-center text-center">
                    <UploadCloud className="w-12 h-12 text-muted-foreground" />
                    <p className="mt-4 text-sm text-muted-foreground">Drag and drop your image here, or click to browse.</p>
                    <Button variant="outline" size="sm" className="mt-4">
                        Upload Image
                    </Button>
                </div>
              </CardContent>
            </Card>
            {qrValue && (
                 <Card>
                    <CardHeader>
                        <CardTitle>QR Code</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center gap-4">
                        <div className="bg-white p-4 rounded-md">
                            <QRCode value={qrValue} size={128} id="product-qr-code" />
                        </div>
                        <Button type="button" variant="outline" size="sm" onClick={downloadQR}>
                            <Download className="mr-2 h-4 w-4" />
                            Download QR
                        </Button>
                    </CardContent>
                </Card>
            )}
          </div>
        </div>
        <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit">{initialData?.id ? 'Save Changes' : 'Create Product & Generate QR'}</Button>
        </div>
      </form>
    </Form>
  );
}
