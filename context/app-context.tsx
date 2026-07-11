"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { 
  ReqBase, ShipBase, NotifBase, CommBase, StockTrx,
  initialRequests, initialShipments, initialNotifications, initialCommodities, initialStockTrx
} from "@/lib/data";

interface AppContextType {
  requests: ReqBase[];
  shipments: ShipBase[];
  notifications: NotifBase[];
  commodities: CommBase[];
  stockTransactions: StockTrx[];
  sendRequest: (fromCoop: string, toCoop: string, commId: string, quantity: number, reason: string) => void;
  approveRequest: (reqId: string, userNo: string, notifId?: string) => void;
  rejectRequest: (reqId: string, notifId?: string) => void;
  scanShipment: (qrCode: string, userNo: string, coopNo: string) => { success: boolean; message: string };
  markNotifAsRead: (notifId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [requests, setRequests] = useState<ReqBase[]>([]);
  const [shipments, setShipments] = useState<ShipBase[]>([]);
  const [notifications, setNotifications] = useState<NotifBase[]>([]);
  const [commodities, setCommodities] = useState<CommBase[]>([]);
  const [stockTransactions, setStockTransactions] = useState<StockTrx[]>([]);

  useEffect(() => {
    // Load from localStorage or use initial data
    const storedRequests = localStorage.getItem("desahub_requests");
    const storedShipments = localStorage.getItem("desahub_shipments");
    const storedNotifs = localStorage.getItem("desahub_notifications");
    const storedComms = localStorage.getItem("desahub_commodities");
    const storedTrx = localStorage.getItem("desahub_stock_transactions");

    setRequests(storedRequests ? JSON.parse(storedRequests) : initialRequests);
    setShipments(storedShipments ? JSON.parse(storedShipments) : initialShipments);
    setNotifications(storedNotifs ? JSON.parse(storedNotifs) : initialNotifications);
    setCommodities(storedComms ? JSON.parse(storedComms) : initialCommodities);
    setStockTransactions(storedTrx ? JSON.parse(storedTrx) : initialStockTrx);
  }, []);

  // Helper to persist state
  const saveState = (
    reqs: ReqBase[], 
    ships: ShipBase[], 
    notifs: NotifBase[], 
    comms: CommBase[], 
    trxs: StockTrx[]
  ) => {
    setRequests(reqs);
    setShipments(ships);
    setNotifications(notifs);
    setCommodities(comms);
    setStockTransactions(trxs);

    localStorage.setItem("desahub_requests", JSON.stringify(reqs));
    localStorage.setItem("desahub_shipments", JSON.stringify(ships));
    localStorage.setItem("desahub_notifications", JSON.stringify(notifs));
    localStorage.setItem("desahub_commodities", JSON.stringify(comms));
    localStorage.setItem("desahub_stock_transactions", JSON.stringify(trxs));
  };

  const sendRequest = (fromCoop: string, toCoop: string, commId: string, quantity: number, reason: string) => {
    const yyyymm = new Date().toISOString().slice(0, 7).replace("-", "");
    const count = requests.filter(r => r.req_id.includes(yyyymm)).length + 1;
    const req_id = `REQ-${yyyymm}-${String(count).padStart(4, "0")}`;

    const newRequest: ReqBase = {
      req_id,
      from_coop: fromCoop,
      to_coop: toCoop,
      comm_id: commId,
      quantity,
      reason,
      status: "NEW",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    const notifCount = notifications.length + 1;
    const notif_id = `NTF-${String(notifCount).padStart(4, "0")}`;
    const newNotif: NotifBase = {
      notif_id,
      coop_no: toCoop, // Notification goes to the provider
      title: "Permintaan Produk Baru",
      message: `Koperasi ${fromCoop} mengajukan permintaan produk sebanyak ${quantity} unit.`,
      reference_type: "Request",
      reference_id: req_id,
      is_read: false,
      created_at: new Date().toISOString()
    };

    saveState(
      [newRequest, ...requests],
      shipments,
      [newNotif, ...notifications],
      commodities,
      stockTransactions
    );
  };

  const approveRequest = (reqId: string, userNo: string, notifId?: string) => {
    const updatedReqs = requests.map(r => {
      if (r.req_id === reqId) {
        return {
          ...r,
          status: "APPROVED" as const,
          approved_by: userNo,
          qr_code: `QR-${reqId.substring(4)}`,
          approved_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
      }
      return r;
    });

    const targetReq = requests.find(r => r.req_id === reqId);
    if (!targetReq) return;

    // Create Shipment record
    const yyyymm = new Date().toISOString().slice(0, 7).replace("-", "");
    const shipCount = shipments.length + 1;
    const ship_id = `TRK-${yyyymm}-${String(shipCount).padStart(4, "0")}`;
    
    const newShipment: ShipBase = {
      ship_id,
      req_id: reqId,
      qr_code: `QR-${reqId.substring(4)}`,
      // Wait, let's create it with status SHIPPED as placeholder or we can use a custom flow. 
      // Actually, let's keep status "SHIPPED" when Koperasi A scans it.
      // Initially, when approved, let's create a pending shipment status, or we can just model "APPROVED" requests.
      // Let's create it as SHIPPED or we can add a 'PENDING' status for shipment? The user schema says: status: SHIPPED, DELIVERED.
      // So let's create it with status SHIPPED only after scan, or create it with status SHIPPED and set shipped_at when scanned.
      // Let's say: when approved, we create the ship_base record with a custom status or we just don't have it yet, and it gets created when scanned.
      // Or we create it with status SHIPPED but null shipped_at.
      status: "SHIPPED", // we start with SHIPPED but we'll mark shipped_at when Koperasi A scans it.
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    const notifCount = notifications.length + 1;
    const notif_id = `NTF-${String(notifCount).padStart(4, "0")}`;
    const newNotif: NotifBase = {
      notif_id,
      coop_no: targetReq.from_coop, // Notify the requester
      title: "Permintaan Produk Disetujui",
      message: `Permintaan Anda (${reqId}) telah disetujui oleh Koperasi ${targetReq.to_coop}. Silakan pantau pengiriman.`,
      reference_type: "Request",
      reference_id: reqId,
      is_read: false,
      created_at: new Date().toISOString()
    };

    let updatedNotifs = [newNotif, ...notifications];
    if (notifId) {
      updatedNotifs = updatedNotifs.map(n => n.notif_id === notifId ? { ...n, is_read: true } : n);
    }

    saveState(
      updatedReqs,
      [newShipment, ...shipments],
      updatedNotifs,
      commodities,
      stockTransactions
    );
  };

  const rejectRequest = (reqId: string, notifId?: string) => {
    const updatedReqs = requests.map(r => {
      if (r.req_id === reqId) {
        return {
          ...r,
          status: "REJECTED" as const,
          rejected_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
      }
      return r;
    });

    const targetReq = requests.find(r => r.req_id === reqId);
    if (!targetReq) return;

    const notifCount = notifications.length + 1;
    const notif_id = `NTF-${String(notifCount).padStart(4, "0")}`;
    const newNotif: NotifBase = {
      notif_id,
      coop_no: targetReq.from_coop,
      title: "Permintaan Produk Ditolak",
      message: `Permintaan Anda (${reqId}) ditolak oleh Koperasi ${targetReq.to_coop}.`,
      reference_type: "Request",
      reference_id: reqId,
      is_read: false,
      created_at: new Date().toISOString()
    };

    let updatedNotifs = [newNotif, ...notifications];
    if (notifId) {
      updatedNotifs = updatedNotifs.map(n => n.notif_id === notifId ? { ...n, is_read: true } : n);
    }

    saveState(
      updatedReqs,
      shipments,
      updatedNotifs,
      commodities,
      stockTransactions
    );
  };

  const scanShipment = (qrCode: string, userNo: string, coopNo: string) => {
    // Find request or shipment by QR code
    const targetShipment = shipments.find(s => s.qr_code === qrCode);
    const targetRequest = requests.find(r => r.qr_code === qrCode);

    if (!targetShipment || !targetRequest) {
      return { success: false, message: "QR Code tidak valid atau pengiriman tidak ditemukan." };
    }

    const isProvider = targetRequest.to_coop === coopNo;
    const isRequester = targetRequest.from_coop === coopNo;

    // Koperasi A (provider) scans before sending
    if (isProvider && !targetShipment.shipped_at) {
      // 1. Update Shipment record
      const updatedShipments = shipments.map(s => {
        if (s.ship_id === targetShipment.ship_id) {
          return {
            ...s,
            status: "SHIPPED" as const,
            shipped_at: new Date().toISOString(),
            shipped_user_no: userNo,
            updated_at: new Date().toISOString()
          };
        }
        return s;
      });

      // 2. Update Request status to SHIPPING
      const updatedRequests = requests.map(r => {
        if (r.req_id === targetRequest.req_id) {
          return {
            ...r,
            status: "SHIPPING" as const,
            updated_at: new Date().toISOString()
          };
        }
        return r;
      });

      // 3. Stock transaction (OUT for provider)
      const yyyymm = new Date().toISOString().slice(0, 7).replace("-", "");
      const trxCount = stockTransactions.length + 1;
      const trx_id = `TRX-${yyyymm}-${String(trxCount).padStart(4, "0")}`;
      const newTrx: StockTrx = {
        trx_id,
        coop_no: coopNo,
        comm_id: targetRequest.comm_id,
        req_id: targetRequest.req_id,
        trx_type: "OUT",
        quantity: targetRequest.quantity,
        created_at: new Date().toISOString()
      };

      // 4. Reduce provider's commodity stock
      const updatedComms = commodities.map(c => {
        if (c.comm_id === targetRequest.comm_id) {
          return {
            ...c,
            comm_qty: Math.max(0, c.comm_qty - targetRequest.quantity),
            updt_at: new Date().toISOString()
          };
        }
        return c;
      });

      // 5. Add notification
      const notifCount = notifications.length + 1;
      const notif_id = `NTF-${String(notifCount).padStart(4, "0")}`;
      const newNotif: NotifBase = {
        notif_id,
        coop_no: targetRequest.from_coop,
        title: "Barang Dalam Pengiriman",
        message: `Koperasi ${coopNo} telah mengirimkan produk untuk request ${targetRequest.req_id}.`,
        reference_type: "Shipment",
        reference_id: targetShipment.ship_id,
        is_read: false,
        created_at: new Date().toISOString()
      };

      saveState(
        updatedRequests,
        updatedShipments,
        [newNotif, ...notifications],
        updatedComms,
        [newTrx, ...stockTransactions]
      );

      return { success: true, message: "Scan Pengiriman Berhasil! Barang siap dikirim." };
    }

    // Koperasi B (requester) scans when items arrive
    if (isRequester && targetShipment.shipped_at && !targetShipment.received_at) {
      // 1. Update Shipment record
      const updatedShipments = shipments.map(s => {
        if (s.ship_id === targetShipment.ship_id) {
          return {
            ...s,
            status: "DELIVERED" as const,
            received_at: new Date().toISOString(),
            received_user_no: userNo,
            updated_at: new Date().toISOString()
          };
        }
        return s;
      });

      // 2. Update Request status to COMPLETED
      const updatedRequests = requests.map(r => {
        if (r.req_id === targetRequest.req_id) {
          return {
            ...r,
            status: "COMPLETED" as const,
            updated_at: new Date().toISOString()
          };
        }
        return r;
      });

      // 3. Stock transaction (IN for requester)
      const yyyymm = new Date().toISOString().slice(0, 7).replace("-", "");
      const trxCount = stockTransactions.length + 1;
      const trx_id = `TRX-${yyyymm}-${String(trxCount).padStart(4, "0")}`;
      const newTrx: StockTrx = {
        trx_id,
        coop_no: coopNo,
        comm_id: targetRequest.comm_id,
        req_id: targetRequest.req_id,
        trx_type: "IN",
        quantity: targetRequest.quantity,
        created_at: new Date().toISOString()
      };

      // 4. Increase requester's commodity stock (find or create)
      const originalComm = commodities.find(c => c.comm_id === targetRequest.comm_id);
      let updatedComms = [...commodities];
      const existingCommInRequester = commodities.find(
        c => c.comm_name === originalComm?.comm_name && c.coop_no === coopNo
      );

      if (existingCommInRequester) {
        updatedComms = commodities.map(c => {
          if (c.comm_id === existingCommInRequester.comm_id) {
            return {
              ...c,
              comm_qty: c.comm_qty + targetRequest.quantity,
              updt_at: new Date().toISOString()
            };
          }
          return c;
        });
      } else if (originalComm) {
        // Create new commodity for requester
        const newCommId = `COM-${String(commodities.length + 1).padStart(3, "0")}`;
        const newComm: CommBase = {
          comm_id: newCommId,
          comm_name: originalComm.comm_name,
          coop_no: coopNo,
          comm_cate: originalComm.comm_cate,
          comm_qty: targetRequest.quantity,
          comm_unit: originalComm.comm_unit,
          comm_price: originalComm.comm_price,
          updt_at: new Date().toISOString()
        };
        updatedComms.push(newComm);
      }

      // 5. Add notification
      const notifCount = notifications.length + 1;
      const notif_id = `NTF-${String(notifCount).padStart(4, "0")}`;
      const newNotif: NotifBase = {
        notif_id,
        coop_no: targetRequest.to_coop,
        title: "Barang Telah Sampai",
        message: `Koperasi ${coopNo} telah menerima produk untuk request ${targetRequest.req_id}.`,
        reference_type: "Shipment",
        reference_id: targetShipment.ship_id,
        is_read: false,
        created_at: new Date().toISOString()
      };

      saveState(
        updatedRequests,
        updatedShipments,
        [newNotif, ...notifications],
        updatedComms,
        [newTrx, ...stockTransactions]
      );

      return { success: true, message: "Scan Penerimaan Berhasil! Stok barang telah ditambahkan ke koperasi Anda." };
    }

    return { 
      success: false, 
      message: "Operasi scan tidak sesuai. Pastikan discan oleh Koperasi pengirim saat berangkat atau Koperasi penerima saat sampai." 
    };
  };

  const markNotifAsRead = (notifId: string) => {
    const updatedNotifs = notifications.map(n => {
      if (n.notif_id === notifId) {
        return { ...n, is_read: true };
      }
      return n;
    });
    saveState(requests, shipments, updatedNotifs, commodities, stockTransactions);
  };

  return (
    <AppContext.Provider value={{ 
      requests, shipments, notifications, commodities, stockTransactions,
      sendRequest, approveRequest, rejectRequest, scanShipment, markNotifAsRead
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
