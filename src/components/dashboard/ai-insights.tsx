
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Bot } from "lucide-react";
import { getBusinessInsight } from "@/ai/flows/business-insights-flow";
import { tours, bookings } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";

export function AiInsights() {
  const [currentInsight, setCurrentInsight] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const getInsight = async () => {
    setIsLoading(true);
    setCurrentInsight(null);
    try {
      const response = await getBusinessInsight({
        tours: JSON.stringify(tours),
        bookings: JSON.stringify(bookings),
      });
      setCurrentInsight(response.insight);
    } catch (error) {
      console.error("Error fetching AI insight:", error);
      toast({
        title: "Error",
        description: "Could not generate an insight. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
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
