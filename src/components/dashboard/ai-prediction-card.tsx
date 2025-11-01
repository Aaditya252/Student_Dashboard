"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { predictMealConsumption } from "@/ai/meal-consumption-prediction";
import { Loader } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const formSchema = z.object({
  mealsPrepared: z.coerce.number().min(1, "Must be at least 1"),
  currentMenu: z.string().min(1, "Menu is required"),
});

export function AiPredictionCard() {
  const [prediction, setPrediction] = useState<{
    consumed: number;
    wasted: number;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      mealsPrepared: 100,
      currentMenu: "Pancakes, Avocado Salad, Chicken Curry",
    },
  });

  const handlePrediction = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setPrediction(null);
    const historicalData = JSON.stringify([
      { date: "2023-10-01", consumed: 85 },
      { date: "2023-10-02", consumed: 92 },
      { date: "2023-10-03", consumed: 78 },
    ]);
    const result = await predictMealConsumption({
      mealsPrepared: values.mealsPrepared,
      historicalConsumptionData: historicalData,
      currentMenu: values.currentMenu,
    });
    setPrediction({
      consumed: result.mealsConsumedPrediction,
      wasted: result.mealsWastedPrediction,
    });
    setIsLoading(false);
  };

  return (
    <Card className="backdrop-blur-sm bg-card/80">
      <CardHeader>
        <CardTitle>AI-Powered Predictions</CardTitle>
        <CardDescription>
          Optimize food preparation and minimize waste.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handlePrediction)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="mealsPrepared"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Meals Prepared Today</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="currentMenu"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Today's Menu</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader className="mr-2 size-4 animate-spin" />}
              Predict Consumption
            </Button>
          </form>
        </Form>
        {prediction && (
          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="font-headline text-2xl font-bold">
                {form.getValues("mealsPrepared")}
              </p>
              <p className="text-sm text-muted-foreground">Prepared</p>
            </div>
            <div>
              <p className="font-headline text-2xl font-bold text-success">
                {prediction.consumed}
              </p>
              <p className="text-sm text-muted-foreground">Consumed</p>
            </div>
            <div>
              <p className="font-headline text-2xl font-bold text-destructive">
                {prediction.wasted}
              </p>
              <p className="text-sm text-muted-foreground">Wasted</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
