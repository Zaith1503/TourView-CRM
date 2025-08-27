
"use client";

import { useState, useEffect } from "react";
import { Bell, Star, DollarSign, Users, PackageWarning } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { generateNotification } from "@/ai/flows/notification-flow";
import type { GenerateNotificationOutput, NotificationEvent } from "@/ai/flows/notification-flow";
import { getSimulatedEvents } from "@/lib/data";
import { Skeleton } from "@/components/ui/skeleton";

type EnrichedNotification = GenerateNotificationOutput & {
    id: string;
};

const iconMap = {
    Star: <Star className="h-5 w-5 text-yellow-400" />,
    DollarSign: <DollarSign className="h-5 w-5 text-green-400" />,
    Users: <Users className="h-5 w-5 text-blue-400" />,
    PackageWarning: <PackageWarning className="h-5 w-5 text-orange-400" />,
};

export function NotificationPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<EnrichedNotification[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchNotifications = async () => {
    setIsLoading(true);
    const events = getSimulatedEvents();
    const notificationPromises = events.map(async (event, index) => {
        try {
            const result = await generateNotification({ event });
            return { ...result, id: `notif-${index}` };
        } catch (error) {
            console.error("Failed to generate notification for event:", event, error);
            return null;
        }
    });

    const results = await Promise.all(notificationPromises);
    setNotifications(results.filter(Boolean) as EnrichedNotification[]);
    setIsLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      fetchNotifications();
    }
  }, [isOpen]);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {!isLoading && notifications.length > 0 && (
             <span className="absolute top-0 right-0 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Notifications</h3>
          <Button variant="ghost" size="sm" onClick={fetchNotifications} disabled={isLoading}>
            Refresh
          </Button>
        </div>
        <div className="mt-4 space-y-4">
            {isLoading ? (
                <>
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                </>
            ) : notifications.length > 0 ? (
                notifications.map((n) => (
                    <div key={n.id} className="flex items-start gap-3">
                        <div>{iconMap[n.icon]}</div>
                        <div className="flex-1">
                            <p className="font-medium text-sm">{n.title}</p>
                            <p className="text-xs text-muted-foreground">{n.description}</p>
                        </div>
                    </div>
                ))
            ) : (
                 <p className="text-sm text-muted-foreground text-center py-4">No new notifications.</p>
            )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

