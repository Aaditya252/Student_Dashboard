import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Truck } from "lucide-react";


export function DeliveryTrackingCard() {

  return (
    <Card className="backdrop-blur-sm bg-card">
      <CardHeader>
        <CardTitle>Delivery Tracking</CardTitle>
        <CardDescription>Your tiffin is on the way!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
            <Truck className="size-6 text-primary" />
            <div className="w-full">
                <p className="text-sm font-medium text-muted-foreground flex justify-between">
                    <span>Out for delivery</span>
                    <span>Est. arrival: 12:45 PM</span>
                </p>
                <Progress value={75} className="mt-1 h-2" />
            </div>
        </div>
        <div className="aspect-video w-full rounded-lg bg-muted flex items-center justify-center">
            <p className="text-sm text-muted-foreground">[Map Placeholder]</p>
        </div>
      </CardContent>
    </Card>
  );
}
