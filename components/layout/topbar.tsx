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
import { Bell, User, LogOut, Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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

  // Filter notifications belonging to this coop
  const myNotifications = notifications.filter(n => n.coop_no === coop?.coop_no);
  const unreadCount = myNotifications.filter(n => !n.is_read).length;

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

  const handleApprove = (e: React.MouseEvent, reqId: string, notifId: string) => {
    e.stopPropagation(); // prevent closing dropdown or marking read too early
    if (user) {
      approveRequest(reqId, user.user_no, notifId);
    }
  };

  const handleReject = (e: React.MouseEvent, reqId: string, notifId: string) => {
    e.stopPropagation();
    rejectRequest(reqId, notifId);
  };

  return (
    <header className="flex h-16 w-full items-center justify-between border-b bg-surface px-6">
      <div className="flex items-center">
        <h1 className="text-xl font-semibold text-foreground">{getPageTitle()}</h1>
      </div>
      <div className="flex items-center space-x-4">
        {/* Notification Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger render={
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-error text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </Button>
          } />
          <DropdownMenuContent align="end" className="w-80 bg-white">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-bold text-primary px-3 py-2 flex justify-between items-center">
                <span>Notifikasi</span>
                {unreadCount > 0 && (
                  <Badge variant="outline" className="text-error border-error text-[10px]">
                    {unreadCount} Baru
                  </Badge>
                )}
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <div className="max-h-80 overflow-y-auto">
              {myNotifications.length === 0 ? (
                <div className="p-4 text-center text-sm text-muted-foreground">
                  Tidak ada notifikasi.
                </div>
              ) : (
                myNotifications.map((notif) => {
                  const relatedRequest = requests.find(r => r.req_id === notif.reference_id);
                  const isNewRequest = notif.reference_type === "Request" && relatedRequest?.status === "NEW";

                  return (
                    <div 
                      key={notif.notif_id}
                      onClick={() => markNotifAsRead(notif.notif_id)}
                      className={`p-3 border-b text-xs cursor-pointer transition-colors hover:bg-muted/30 ${!notif.is_read ? 'bg-primary/5 font-medium' : ''}`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-semibold text-foreground">{notif.title}</span>
                        <span className="text-[10px] text-muted-foreground">
                          {notif.created_at ? new Date(notif.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ""}
                        </span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-2">{notif.message}</p>
                      
                      {isNewRequest && relatedRequest && (
                        <div className="bg-white/50 border rounded-md p-2 mb-2 text-[10px] space-y-1">
                          <p><strong>Produk:</strong> {commodities.find(c => c.comm_id === relatedRequest.comm_id)?.comm_name || relatedRequest.comm_id}</p>
                          <p><strong>Jumlah:</strong> {relatedRequest.quantity}</p>
                          {relatedRequest.reason && <p><strong>Catatan:</strong> {relatedRequest.reason}</p>}
                        </div>
                      )}
                      
                      {/* Interactive Request Action Buttons */}
                      {isNewRequest && (
                        <div className="flex gap-2 mt-2">
                          <Button 
                            size="xs" 
                            className="bg-secondary text-white hover:bg-secondary/90 flex items-center gap-1 text-[10px]"
                            onClick={(e) => handleApprove(e, notif.reference_id, notif.notif_id)}
                          >
                            <Check className="h-3 w-3" /> Terima
                          </Button>
                          <Button 
                            size="xs" 
                            variant="destructive"
                            className="flex items-center gap-1 text-[10px]"
                            onClick={(e) => handleReject(e, notif.reference_id, notif.notif_id)}
                          >
                            <X className="h-3 w-3" /> Tolak
                          </Button>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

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
