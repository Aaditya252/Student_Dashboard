"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import { useState } from "react";
import { Input } from "../ui/input";

const quickTips = [10, 20, 50];

export function TipJarCard() {
    const [selectedTip, setSelectedTip] = useState<number | null>(null);

  return (
    <Card className="backdrop-blur-sm bg-card/80">
      <CardHeader>
        <CardTitle>Tip Jar</CardTitle>
        <CardDescription>Show some love to our amazing staff!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-2">
            {quickTips.map(tip => (
                <Button 
                    key={tip}
                    variant={selectedTip === tip ? "default" : "outline"}
                    onClick={() => setSelectedTip(tip)}
                >
                    ₹{tip}
                </Button>
            ))}
        </div>
        <Input placeholder="Or enter a custom amount" type="number" />
        <Input placeholder="Add a thank-you note (optional)" />
        <Button className="w-full">Send Tip</Button>
      </CardContent>
    </Card>
  );
}
