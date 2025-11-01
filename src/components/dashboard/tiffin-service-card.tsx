import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import { Pause, Play, Settings } from "lucide-react";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";

export function TiffinServiceCard() {
  return (
    <Card className="backdrop-blur-sm bg-card/80">
      <CardHeader>
        <CardTitle>Tiffin Service</CardTitle>
        <CardDescription>Manage your subscription and deliveries.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between rounded-lg bg-primary/10 p-4">
            <div>
                <p className="font-semibold">Weekly Plan</p>
                <p className="text-sm text-muted-foreground">Next delivery: Tomorrow, 1:00 PM</p>
            </div>
            <div className="flex items-center gap-2">
                <Switch id="delivery-pause" />
                <Label htmlFor="delivery-pause" className="text-sm font-medium">Pause</Label>
            </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <Button variant="outline">
                <Settings className="mr-2 size-4" />
                Adjust Schedule
            </Button>
            <Button>
                Customize Plan
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
