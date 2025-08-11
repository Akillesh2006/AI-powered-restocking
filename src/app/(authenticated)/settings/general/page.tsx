import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


export default function GeneralSettingsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>General Settings</CardTitle>
        <CardDescription>
          Manage your global application settings.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-2">
          <Label htmlFor="threshold">Default Restock Threshold</Label>
          <Input id="threshold" type="number" defaultValue="10" />
          <p className="text-xs text-muted-foreground">
            The default stock level that triggers a low stock alert.
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="expiry-alert">Expiry Alert Window (Days)</Label>
          <Input id="expiry-alert" type="number" defaultValue="30" />
           <p className="text-xs text-muted-foreground">
            Get alerts for products expiring within this many days.
          </p>
        </div>
        <div className="space-y-2">
            <Label htmlFor="timezone">Timezone</Label>
            <Select>
                <SelectTrigger id="timezone">
                    <SelectValue placeholder="Select timezone" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="gmt-5">America/New_York (GMT-5)</SelectItem>
                    <SelectItem value="gmt-8">America/Los_Angeles (GMT-8)</SelectItem>
                    <SelectItem value="gmt+1">Europe/London (GMT+1)</SelectItem>
                </SelectContent>
            </Select>
             <p className="text-xs text-muted-foreground">
                Set your local timezone for accurate expiry dates.
            </p>
        </div>
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-0.5">
            <Label className="text-base">Dark Mode</Label>
            <p className="text-sm text-muted-foreground">
                Enable or disable dark mode for the application.
            </p>
          </div>
          <Switch />
        </div>
      </CardContent>
      <CardFooter>
        <Button>Save Changes</Button>
      </CardFooter>
    </Card>
  );
}
