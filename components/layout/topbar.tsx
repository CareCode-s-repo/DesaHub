"use client";

import { useAuth } from "@/context/auth-context";
import { useApp } from "@/context/app-context";
import { 
  DropdownMenu, 
  DropdownMenuTrigger, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator,
  DropdownMenuGroup
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { User, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";

export function Topbar() {
  const { user, coop, logout } = useAuth();
  const { notifications, requests, commodities, approveRequest, rejectRequest, markNotifAsRead } = useApp();
  
  const handleLogout = async () => {
    if (window.confirm("Apakah Anda yakin ingin keluar dari DesaHub?")) {
      await logout();
      window.location.href = "/login";
    }
  };

  const pathname = usePathname();

  const getPageTitle = () => {
    switch (pathname) {
      case "/":
        return "Dashboard Overview";
      case "/forecasting":
        return "Village Forecasting";
      case "/connect":
        return "Village Connect";
      case "/tracking":
        return "Supply Tracking";
      default:
        return "DesaHub";
    }
  };

  return (
    <header className="flex h-16 w-full items-center justify-between border-b bg-surface px-6">
      <div className="flex items-center">
        <h1 className="text-xl font-semibold text-foreground">{getPageTitle()}</h1>
      </div>
      <div className="flex items-center space-x-4">
        {/* User Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger nativeButton={false} render={
            <div className="flex items-center space-x-2 cursor-pointer select-none">
              <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-white font-bold">
                {user?.name.slice(0, 1)}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-foreground leading-none">{user?.name}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{coop?.name}</p>
              </div>
            </div>
          } />
          <DropdownMenuContent align="end" className="w-56 bg-white">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-semibold">
                <p className="text-sm">{user?.name}</p>
                <p className="text-xs text-muted-foreground font-normal">{coop?.name}</p>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={handleLogout}
              className="text-red-600 hover:bg-red-500 hover:text-white focus:bg-red-500 focus:text-white cursor-pointer transition-colors"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Keluar (Logout)</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
