
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  FerrisWheel,
  BarChart3,
  Briefcase,
  Truck,
  Receipt,
  HeartHandshake,
  Calculator,
  Store,
  MountainSnow,
  Calendar as CalendarIcon,
  MessageSquareWarning,
  CreditCard,
} from "lucide-react";
import { Button } from "../ui/button";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const mainNavItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard, color: "text-sky-400" },
  { href: "/schedule", label: "Schedule", icon: CalendarIcon, color: "text-rose-400" },
  { href: "/customers", label: "Customers", icon: Users, color: "text-amber-400" },
  { href: "/bookings", label: "Bookings", icon: CalendarDays, color: "text-violet-400" },
  { href: "/tours", label: "Tours", icon: FerrisWheel, color: "text-emerald-400" },
  { href: "/analytics", label: "Analytics", icon: BarChart3, color: "text-indigo-400" },
  { href: "/pqr", label: "PQR & Comments", icon: MessageSquareWarning, color: "text-orange-400" },
  { href: "/payments", label: "Control de Pagos", icon: CreditCard, color: "text-lime-400" },
];

const mgmtNavItems = [
  { href: "/administration", label: "Administración", icon: Briefcase, color: "text-cyan-400" },
  { href: "/suppliers", label: "Proveedores", icon: Truck, color: "text-fuchsia-400" },
  { href: "/expenses", label: "Gastos", icon: Receipt, color: "text-teal-400" },
  { href: "/hr", label: "Talento Humano", icon: HeartHandshake, color: "text-pink-400" },
  { href: "/accounting", label: "Contabilidad", icon: Calculator, color: "text-green-400" },
  { href: "/commercial", label: "Comercial", icon: Store, color: "text-yellow-400" },
]

export function SidebarNav() {
  const pathname = usePathname();
  const { state } = useSidebar();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center justify-between">
           <div className="flex items-center gap-2">
             <Button variant="ghost" size="icon" className="shrink-0">
               <MountainSnow className="size-5 text-primary" />
            </Button>
            <div className="flex flex-col items-start">
                 <h2 className="text-lg font-semibold text-primary group-data-[collapsible=icon]:hidden">
                TourView CRM
                </h2>
            </div>
          </div>
          <div
            className={cn(
              "p-2 group-data-[collapsible=icon]:-translate-x-2 transition-transform ease-in-out duration-300",
              state === "collapsed" && "group-data-[collapsible=icon]:translate-x-0"
            )}
          >
            <SidebarTrigger />
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {mainNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon className={`size-4 ${item.color}`} />
                  <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarSeparator />
        <SidebarMenu>
           {mgmtNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon className={`size-4 ${item.color}`} />
                  <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="group-data-[collapsible=icon]:hidden">
        <div className="p-4 text-xs text-center text-muted-foreground">
            © 2024 TourView CRM
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
