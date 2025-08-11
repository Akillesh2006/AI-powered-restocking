"use client";

import type { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpDown, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/lib/types";

const getStockStatus = (stock: number, threshold: number): "ok" | "low" | "out" => {
  if (stock === 0) return "out";
  if (stock <= threshold) return "low";
  return "ok";
};

const getExpiryStatus = (expiryDate: string): "ok" | "soon" | "expired" => {
  const now = new Date();
  const expiry = new Date(expiryDate);
  const daysUntilExpiry = (expiry.getTime() - now.getTime()) / (1000 * 3600 * 24);
  
  if (daysUntilExpiry < 0) return "expired";
  if (daysUntilExpiry <= 30) return "soon";
  return "ok";
};

export const columns: ColumnDef<Product>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: "Product",
    cell: ({ row }) => {
      const product = row.original;
      return (
        <div className="flex items-center gap-4">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={40}
            height={40}
            className="rounded-md"
            data-ai-hint="product image"
          />
          <div>
            <Link href={`/products/${product.id}`} className="font-medium hover:underline">
              {product.name}
            </Link>
            <div className="text-sm text-muted-foreground">{product.sku}</div>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "stock",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Stock
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
        const { stock, threshold } = row.original;
        const status = getStockStatus(stock, threshold);
        
        return (
            <div className="flex items-center gap-2">
                <span className="font-medium">{stock}</span>
                {status === 'low' && (
                    <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200">
                        Low
                    </Badge>
                )}
                 {status === 'out' && (
                    <Badge variant="destructive">
                        Out
                    </Badge>
                )}
            </div>
        );
    }
  },
  {
    accessorKey: "threshold",
    header: "Threshold",
  },
  {
    accessorKey: "expiryDate",
    header: "Expiry Date",
    cell: ({ row }) => {
      const { expiryDate } = row.original;
      const status = getExpiryStatus(expiryDate);
      const formattedDate = new Date(expiryDate).toLocaleDateString();

      return (
          <div className="flex items-center gap-2">
              <span>{formattedDate}</span>
                {status === 'soon' && (
                    <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200">
                        Expires Soon
                    </Badge>
                )}
                {status === 'expired' && (
                    <Badge variant="destructive">
                        Expired
                    </Badge>
                )}
          </div>
      );
    },
  },
  {
    accessorKey: "category",
    header: "Category",
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const product = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem asChild>
                <Link href={`/products/${product.id}`}>View Details</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
                <Pencil className="mr-2 h-4 w-4" />
                Edit
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
