import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { type Meal } from "@/lib/types";
import Image from "next/image";
import { Button } from "../ui/button";
import { Flame, Star, Zap } from "lucide-react";
import { BreakfastIcon, LunchIcon, DinnerIcon } from "../icons";

const meals: Record<string, Meal> = {
  breakfast: {
    name: "Pancakes & Berries",
    calories: 450,
    nutrition: "High in carbs",
    image: PlaceHolderImages.find((img) => img.id === "breakfast-1"),
  },
  lunch: {
    name: "Avocado Salad",
    calories: 320,
    nutrition: "Rich in vitamins",
    image: PlaceHolderImages.find((img) => img.id === "lunch-1"),
  },
  dinner: {
    name: "Chicken Curry",
    calories: 680,
    nutrition: "High in protein",
    image: PlaceHolderImages.find((img) => img.id === "dinner-1"),
  },
};

const MealTabContent = ({ meal }: { meal: Meal }) => (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
      <div className="sm:col-span-2">
        {meal.image && (
          <Image
            src={meal.image.imageUrl}
            alt={meal.name}
            width={300}
            height={200}
            className="aspect-video w-full rounded-lg object-cover"
            data-ai-hint={meal.image.imageHint}
          />
        )}
      </div>
      <div className="flex flex-col justify-between sm:col-span-3">
        <div>
          <h3 className="font-headline text-xl font-semibold">{meal.name}</h3>
          <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                  <Flame className="size-4 text-warning" />
                  {meal.calories} kcal
              </span>
              <span className="flex items-center gap-1.5">
                  <Zap className="size-4 text-warning" />
                  {meal.nutrition}
              </span>
          </div>
        </div>
        <Button variant="outline" className="mt-4 w-full sm:w-auto">
          <Star className="mr-2 size-4" />
          Rate this meal
        </Button>
      </div>
    </div>
  );

export function MealSelectionCard() {
  return (
    <Card className="overflow-hidden backdrop-blur-sm bg-card/80">
        <CardHeader>
          <CardTitle>Today's Menu</CardTitle>
          <CardDescription>
            Check out the delicious and nutritious meals available today.
          </CardDescription>
        </CardHeader>
        <CardContent>
        <Tabs defaultValue="breakfast">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="breakfast" className="gap-2">
              <BreakfastIcon className="size-5" /> Breakfast
            </TabsTrigger>
            <TabsTrigger value="lunch" className="gap-2">
              <LunchIcon className="size-5" /> Lunch
            </TabsTrigger>
            <TabsTrigger value="dinner" className="gap-2">
              <DinnerIcon className="size-5" /> Dinner
            </TabsTrigger>
          </TabsList>
          <TabsContent value="breakfast" className="mt-4">
            <MealTabContent meal={meals.breakfast} />
          </TabsContent>
          <TabsContent value="lunch" className="mt-4">
            <MealTabContent meal={meals.lunch} />
          </TabsContent>
          <TabsContent value="dinner" className="mt-4">
            <MealTabContent meal={meals.dinner} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
