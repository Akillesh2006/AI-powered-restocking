import { PageHeader } from "@/components/common/page-header";
import { RestockSuggestions } from "@/components/ai-restock/restock-suggestions";

export default function AiRestockPage() {
  return (
    <>
      <PageHeader
        title="AI-Powered Restocking"
        description="Automatically generate and place orders for low-stock products based on AI predictions."
      />
      <RestockSuggestions />
    </>
  );
}
