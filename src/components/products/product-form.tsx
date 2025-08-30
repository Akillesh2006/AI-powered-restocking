"use client";

import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import { PlusCircle, Trash2 } from "lucide-react";
import React from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/types";
import { useProductStore } from "@/lib/store";

const salesDataSchema = z.object({
    month: z.string().min(3, "Month is required."),
    sales: z.coerce.number().int().nonnegative("Sales must be a non-negative number."),
    stock: z.coerce.number().int().nonnegative("Stock must be a non-negative number."),
});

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
  salesData: z.array(salesDataSchema).optional(),
});

type ProductFormValues = z.infer<typeof productFormSchema>;

export function ProductForm({
  initialData,
}: {
  initialData?: Partial<ProductFormValues> & { id?: string };
}) {
  const router = useRouter();
  const { addProduct, updateProduct } = useProductStore();
  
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
      salesData: initialData?.salesData || [],
      ...initialData,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "salesData",
  });

  function onSubmit(data: ProductFormValues) {
    const newId = `prod_${Math.random().toString(36).substr(2, 9)}`;
    const newProduct: Product = {
        id: initialData?.id || newId,
        ...data,
        description: data.description || '',
    };
    
    if (initialData?.id) {
        updateProduct(newProduct);
    } else {
        addProduct(newProduct);
    }
    
    router.push('/all-products');
  }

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
            <Card>
                <CardHeader>
                    <CardTitle>Sales Data</CardTitle>
                    <CardDescription>
                        Enter historical sales and stock data for this product.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {fields.map((field, index) => (
                        <div key={field.id} className="flex items-end gap-4 p-2 border rounded-lg">
                            <FormField
                                control={form.control}
                                name={`salesData.${index}.month`}
                                render={({ field }) => (
                                    <FormItem className="flex-1">
                                    <FormLabel>Month</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g. Jan" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name={`salesData.${index}.sales`}
                                render={({ field }) => (
                                    <FormItem className="flex-1">
                                    <FormLabel>Sales</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="0" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name={`salesData.${index}.stock`}
                                render={({ field }) => (
                                    <FormItem className="flex-1">
                                    <FormLabel>Stock</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="0" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                        </div>
                    ))}
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => append({ month: '', sales: 0, stock: 0 })}
                    >
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Month
                    </Button>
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
          </div>
        </div>
        <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit">{initialData?.id ? 'Save Changes' : 'Create Product'}</Button>
        </div>
      </form>
    </Form>
  );
}
