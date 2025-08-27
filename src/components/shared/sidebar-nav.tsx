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

const mainNavItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/schedule", label: "Schedule", icon: CalendarIcon },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/bookings", label: "Bookings", icon: CalendarDays },
  { href: "/tours", label: "Tours", icon: FerrisWheel },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/pqr", label: "PQR & Comments", icon: MessageSquareWarning },
  { href: "/payments", label: "Control de Pagos", icon: CreditCard },
];

const mgmtNavItems = [
  { href: "/administration", label: "Administración", icon: Briefcase },
  { href: "/suppliers", label: "Proveedores", icon: Truck },
  { href: "/expenses", label: "Gastos", icon: Receipt },
  { href: "/hr", label: "Talento Humano", icon: HeartHandshake },
  { href: "/accounting", label: "Contabilidad", icon: Calculator },
  { href: "/commercial", label: "Comercial", icon: Store },
]

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="shrink-0">
             <MountainSnow className="size-5 text-primary" />
          </Button>
          <h2 className="text-lg font-semibold text-primary">TourView CRM</h2>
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
                  <item.icon className="size-4" />
                  <span>{item.label}</span>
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
                  <item.icon className="size-4" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarTrigger />
      </SidebarFooter>
    </Sidebar>
  );
}
