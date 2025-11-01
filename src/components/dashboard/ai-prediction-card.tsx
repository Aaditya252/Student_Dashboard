"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { useEffect, useState } from "react";
import { Cpu, Users, Trash2 } from "lucide-react";
import { ChartTooltip, ChartTooltipContent, ChartContainer } from "../ui/chart";

const chartData = [
  { meal: "Predicted", count: 450, fill: "hsl(var(--secondary))" },
  { meal: "Served", count: 380, fill: "hsl(var(--primary))" },
];

const AnimatedCounter = ({ value }: { value: number }) => {
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentValue((prev) => {
        if (prev < value) {
          return Math.min(prev + Math.ceil((value - prev) / 10), value);
        }
        return prev;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [value]);

  return <span>{currentValue}</span>;
};

export function AiPredictionCard() {
  const [prepared, setPrepared] = useState(0);
  const [consumed, setConsumed] = useState(0);

  useEffect(() => {
    // Simulate live updates
    setPrepared(480);
    setConsumed(380);
    
    const interval = setInterval(() => {
        setConsumed(prev => Math.min(prev + Math.floor(Math.random() * 3), prepared));
    }, 3000);

    return () => clearInterval(interval);
  }, [prepared]);


  const wasted = prepared - consumed;

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Meal Prediction</CardTitle>
        <CardDescription>Predicted vs. actual meals today</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <ChartContainer config={{}} className="h-full w-full">
              <BarChart
                data={chartData}
                layout="vertical"
                margin={{ left: 10, right: 10, top: 10, bottom: 10 }}
              >
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="meal"
                  stroke="hsl(var(--muted-foreground))"
                  axisLine={false}
                  tickLine={false}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Bar dataKey="count" radius={8} barSize={32} />
              </BarChart>
            </ChartContainer>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="flex items-center justify-center gap-2 text-primary">
              <Cpu className="size-5" />
              <p className="font-headline text-2xl font-semibold">
                <AnimatedCounter value={prepared} />
              </p>
            </div>
            <p className="text-xs text-muted-foreground">Meals Prepared</p>
          </div>
          <div>
            <div className="flex items-center justify-center gap-2 text-success">
              <Users className="size-5" />
              <p className="font-headline text-2xl font-semibold">
                <AnimatedCounter value={consumed} />
              </p>
            </div>
            <p className="text-xs text-muted-foreground">Consumed</p>
          </div>
          <div>
            <div className="flex items-center justify-center gap-2 text-destructive">
              <Trash2 className="size-5" />
              <p className="font-headline text-2xl font-semibold">
                <AnimatedCounter value={wasted} />
              </p>
            </div>
            <p className="text-xs text-muted-foreground">Wasted</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
