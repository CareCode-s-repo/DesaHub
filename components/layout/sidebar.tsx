"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, LineChart, Map, QrCode } from "lucide-react";
import { useAuth } from "@/context/auth-context";

import Image from "next/image";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Village Forecasting", href: "/forecasting", icon: LineChart },
];

export function Sidebar() {
  const pathname = usePathname();
  const { coop } = useAuth();

  return (
    <div className="flex h-screen w-64 flex-col bg-primary text-white">
      <div className="flex h-16 items-center px-6 text-xl font-bold border-b border-[#044147] gap-3">
        <Image src="/logo.png" alt="DesaHub Logo" width={28} height={28} className="brightness-0 invert object-contain" />
        <span>DesaHub</span>
      </div>
      <nav className="flex-1 space-y-2 py-4 px-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-secondary text-white"
                  : "text-white/80 hover:bg-[#044147] hover:text-white"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
      {coop && (
        <div className="mx-3 my-2 rounded-lg bg-[#044147] p-3 text-xs border border-white/5">
          <p className="font-semibold text-white/95 leading-tight">{coop.name}</p>
          <p className="text-[10px] text-white/50 font-mono mt-1">{coop.coop_no}</p>
        </div>
      )}
      <div className="p-4 text-xs text-white/60">
        © 2026 DesaHub
      </div>
    </div>
  );
}
