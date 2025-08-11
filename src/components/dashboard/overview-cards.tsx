import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { overviewCards } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown } from 'lucide-react';

export function OverviewCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {overviewCards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            <card.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            {card.change && (
              <p className="text-xs text-muted-foreground flex items-center">
                 {card.changeType === 'increase' ? <ArrowUp className="h-3 w-3 text-red-500 mr-1" /> : card.changeType === 'decrease' ? <ArrowDown className="h-3 w-3 text-green-500 mr-1" /> : null}
                {card.change}
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
