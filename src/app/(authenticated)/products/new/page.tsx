import { PageHeader } from "@/components/common/page-header";
import { ProductForm } from "@/components/products/product-form";

export default function NewProductPage() {
  return (
    <>
      <PageHeader
        title="Add New Product"
        description="Fill in the details below to add a new product to your inventory."
      />
      <ProductForm />
    </>
  );
}
