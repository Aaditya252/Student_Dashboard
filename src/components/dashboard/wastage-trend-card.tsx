"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { ChartTooltip, ChartTooltipContent, ChartContainer } from "../ui/chart";

const chartData = [
  { day: "Mon", wastage: 58 },
  { day: "Tue", wastage: 42 },
  { day: "Wed", wastage: 65 },
  { day: "Thu", wastage: 30 },
  { day: "Fri", wastage: 45 },
  { day: "Sat", wastage: 22 },
  { day: "Sun", wastage: 15 },
];

export function WastageTrendCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Wastage Trend</CardTitle>
        <CardDescription>
          Food wastage in meals over the last 7 days.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <ChartContainer config={{}}>
                <AreaChart data={chartData} margin={{ left: 0, right: 10, top: 10, bottom: 0 }}>
                    <defs>
                        <linearGradient id="wasteGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="hsl(var(--success))" stopOpacity={0.1}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis
                        dataKey="day"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        tickFormatter={(value) => value.slice(0, 3)}
                    />
                    <YAxis tickLine={false} axisLine={false} tickMargin={8} unit="%" />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                    <Area
                        dataKey="wastage"
                        type="monotone"
                        stroke="hsl(var(--destructive))"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#wasteGradient)"
                    />
                </AreaChart>
                </ChartContainer>
            </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
