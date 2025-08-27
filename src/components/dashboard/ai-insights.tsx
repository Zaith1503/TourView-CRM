"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Bot } from "lucide-react";

const insights = [
  "**Trend Alert:** 'Coastal Kayaking' revenue is up 25% month-over-month. Consider increasing capacity or adding more time slots.",
  "**Occupancy Opportunity:** 'Historical Walking Tour' has a low occupancy rate on weekdays. Suggest running a '2-for-1' promotion Tuesday-Thursday.",
  "**Customer Preference:** Customers who booked 'Mountain Adventure' also frequently inquire about 'Coastal Kayaking'. You could bundle these as an 'Adventure Package'.",
];

export function AiInsights() {
  const [currentInsight, setCurrentInsight] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const getInsight = () => {
    setIsLoading(true);
    setCurrentInsight(null);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * insights.length);
      setCurrentInsight(insights[randomIndex]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>AI-Powered Insights</CardTitle>
        <Button onClick={getInsight} disabled={isLoading}>
          <Sparkles className="mr-2 h-4 w-4" />
          {isLoading ? "Generating..." : "Get New Insight"}
        </Button>
      </CardHeader>
      <CardContent>
        <div className="flex items-start p-4 rounded-lg min-h-[100px]">
          <Bot className="h-8 w-8 text-primary mr-4" />
          <div className="flex-1 pt-1">
            {isLoading && <p className="text-muted-foreground">Analyzing your data...</p>}
            {currentInsight ? (
              <p className="text-foreground" dangerouslySetInnerHTML={{ __html: currentInsight.replace(/\*\*(.*?)\*\*/g, '<strong class="text-primary">$1</strong>') }} />
            ) : !isLoading && (
              <p className="text-muted-foreground">Click the button to generate an insight based on your latest KPIs.</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
