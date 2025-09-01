
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function RestockSuggestions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Features Temporarily Unavailable</CardTitle>
        <CardDescription>
          The AI-powered restocking features are currently being updated. Please check back later.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>We are working to improve our AI suggestions. Thank you for your patience.</p>
      </CardContent>
    </Card>
  );
}
