"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Bell, X } from "lucide-react";
import { useState } from "react";

export function NotificationsBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  return (
    <Alert className="relative bg-primary/10 border-primary/20">
      <Bell className="h-4 w-4 !text-primary" />
      <AlertTitle className="font-headline text-primary">New Update!</AlertTitle>
      <AlertDescription className="text-foreground/80">
        The menu for next week has been updated. Don't forget to book your
        meals in advance!
      </AlertDescription>
      <Button 
        variant="ghost" 
        size="icon" 
        className="absolute right-2 top-2 h-7 w-7 text-primary/70 hover:text-primary"
        onClick={() => setIsVisible(false)}
        >
        <X className="h-4 w-4" />
      </Button>
    </Alert>
  );
}
