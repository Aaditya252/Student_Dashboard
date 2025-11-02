import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Search, Truck } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";


export function DeliveryTrackingCard() {

  return (
    <Card className="backdrop-blur-sm bg-card/80">
      <CardHeader>
        <CardTitle>Delivery Tracking</CardTitle>
        <CardDescription>Your tiffin is on the way! Or find a mess near you.</CardDescription>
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
        <div className="relative">
          <Input placeholder="Search for a location..." className="pr-10" />
          <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
            <Search className="size-4" />
            <span className="sr-only">Search</span>
          </Button>
        </div>
        <div className="aspect-video w-full rounded-lg overflow-hidden border">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119207.2798033742!2d72.9463728135836!3d21.15549772392437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e59411d1563%3A0xfe4558290938b042!2sSurat%2C%20Gujarat%2C%20India!5e0!3m2!1sen!2sus!4v1722369792478!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </CardContent>
    </Card>
  );
}
