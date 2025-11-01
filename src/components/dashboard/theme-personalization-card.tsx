
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import { Camera, Wand2 } from "lucide-react";
import { Input } from "../ui/input";

export function ThemePersonalizationCard() {
  return (
    <Card className="backdrop-blur-sm bg-card/80">
      <CardHeader>
        <CardTitle>Color Theme</CardTitle>
        <CardDescription>Personalize your dashboard's look and feel.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button variant="outline" className="w-full">
            <Camera className="mr-2 size-4"/>
            Scan Face with Webcam
        </Button>
        <div className="text-center text-xs text-muted-foreground">OR</div>
        <Input type="color" defaultValue="#9D4EDD" className="p-0 h-10" />
        <Button className="w-full">
            <Wand2 className="mr-2 size-4" />
            Apply Theme
        </Button>
      </CardContent>
    </Card>
  );
}
