import type { Metadata } from "next";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Bell,
  ChevronDown,
} from "lucide-react";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SmartMessLogo } from "@/components/icons";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import React from "react";
import { FloatingFood } from "@/components/floating-food";
import { BackgroundAnimation } from "@/components/background-animation";

export const metadata: Metadata = {
  title: "SmartMess Student Hub",
  description: "Your daily meal management dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const userAvatar = PlaceHolderImages.find((img) => img.id === 'student-avatar');

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <BackgroundAnimation />
        <FloatingFood />
        <div className="flex min-h-screen w-full flex-col">
          <header className="flex h-16 items-center justify-between gap-4 border-b bg-transparent px-4 md:px-6">
            <div className="flex items-center gap-4">
              <SmartMessLogo className="size-8 text-primary" />
              <h1 className="font-headline text-xl font-semibold md:text-2xl">
                Dashboard
              </h1>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
              <div className="hidden items-center gap-2 md:flex">
                <Button variant="outline" size="sm">Book Today’s Meal</Button>
                <Button variant="outline" size="sm">View Menu</Button>
                <Button size="sm">Give Feedback</Button>
              </div>
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
                <span className="sr-only">Notifications</span>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                   <Button variant="ghost" className="flex items-center gap-2 p-1 h-auto rounded-full">
                    <Avatar className="h-9 w-9">
                      <AvatarImage
                        src={userAvatar?.imageUrl || "https://picsum.photos/seed/student/100/100"}
                        alt={userAvatar?.description || "User"}
                        data-ai-hint={userAvatar?.imageHint || "student avatar"}
                      />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                     <span className="hidden lg:inline">Jane Doe</span>
                    <ChevronDown className="hidden h-4 w-4 lg:inline" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
