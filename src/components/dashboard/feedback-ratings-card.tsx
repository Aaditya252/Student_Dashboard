"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import { Star } from "lucide-react";
import { useState } from "react";
import { Textarea } from "../ui/textarea";

export function FeedbackRatingsCard() {
    const [rating, setRating] = useState(0);

  return (
    <Card className="backdrop-blur-sm bg-card/80">
      <CardHeader>
        <CardTitle>Feedback & Ratings</CardTitle>
        <CardDescription>How was your last meal?</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
            <p className="text-sm font-medium mb-2">Rate "Avocado Salad"</p>
            <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Button key={star} variant="ghost" size="icon" className="h-8 w-8" onClick={() => setRating(star)}>
                        <Star className={`size-5 transition-colors ${rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/50'}`} />
                    </Button>
                ))}
            </div>
        </div>
        <Textarea placeholder="Tell us more about your experience..." />
        <Button className="w-full">Submit Feedback</Button>
      </CardContent>
    </Card>
  );
}
