import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UploadCloud } from "lucide-react";

export default function CsvImportPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Bulk Product Import</CardTitle>
        <CardDescription>
          Upload a CSV file to add multiple products at once.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="csv-file">CSV File</Label>
          <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10 dark:border-gray-100/25">
            <div className="text-center">
              <UploadCloud className="mx-auto h-12 w-12 text-gray-300" aria-hidden="true" />
              <div className="mt-4 flex text-sm leading-6 text-gray-600 dark:text-gray-400">
                <label
                  htmlFor="csv-file"
                  className="relative cursor-pointer rounded-md bg-background font-semibold text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 hover:text-primary/80"
                >
                  <span>Upload a file</span>
                  <Input id="csv-file" name="csv-file" type="file" className="sr-only" accept=".csv" />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs leading-5 text-gray-600 dark:text-gray-400">CSV up to 10MB</p>
            </div>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Make sure your CSV has the following columns: `name`, `sku`, `stock`, `threshold`, `expiryDate`, `category`, `supplier`, `unitPrice`.
        </p>
      </CardContent>
      <CardFooter>
        <Button>Validate & Preview</Button>
      </CardFooter>
    </Card>
  );
}
