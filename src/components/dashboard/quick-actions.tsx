import { Button } from "@/components/ui/button";
import { CalendarCheck, Utensils, Star, PauseCircle } from "lucide-react";

export function QuickActions() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Button size="lg" variant="outline" className="backdrop-blur-sm bg-card/80 justify-start text-base py-6">
            <CalendarCheck className="mr-4" />
            <span>Pre-order Meal</span>
        </Button>
        <Button size="lg" variant="outline" className="backdrop-blur-sm bg-card/80 justify-start text-base py-6">
            <Utensils className="mr-4" />
            <span>View Menu</span>
        </Button>
        <Button size="lg" variant="outline" className="backdrop-blur-sm bg-card/80 justify-start text-base py-6">
            <Star className="mr-4"/>
            <span>Give Feedback</span>
        </Button>
        <Button size="lg" variant="outline" className="backdrop-blur-sm bg-card/80 justify-start text-base py-6">
            <PauseCircle className="mr-4"/>
            <span>Pause Delivery</span>
        </Button>
    </div>
  );
}
