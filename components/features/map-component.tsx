"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { initialCoops } from "@/lib/data";
import { useApp } from "@/context/app-context";
import { useAuth } from "@/context/auth-context";

// Fix for default marker icon in Leaflet + Next.js
const customIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// A component to automatically fit the map to all markers
function MapBounds() {
  const map = useMap();
  
  useEffect(() => {
    if (initialCoops.length === 0) return;
    
    // Filter out coops without coordinates just in case
    const validCoops = initialCoops.filter(c => c.lat !== undefined && c.lng !== undefined);
    const bounds = L.latLngBounds(validCoops.map(c => [c.lat!, c.lng!]));
    map.fitBounds(bounds, { padding: [50, 50] });
  }, [map]);

  return null;
}

export default function MapComponent() {
  const { coop } = useAuth();
  const { commodities } = useApp();

  if (!coop) return null;

  return (
    <div className="h-full w-full rounded-lg overflow-hidden border">
      <MapContainer 
        center={[-6.914744, 107.609810]} 
        zoom={12} 
        style={{ height: "100%", width: "100%", zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {(() => {
          const myComms = commodities.filter(c => c.coop_no === coop.coop_no);
          return (
            <Marker key={coop.coop_no} position={[coop.lat!, coop.lng!]} icon={customIcon}>
              <Popup>
                <div className="p-1 min-w-[200px]">
                  <h3 className="font-bold text-primary text-sm">{coop.name}</h3>
                  <p className="text-[10px] text-muted-foreground mb-2">{coop.address}</p>
                  <div className="text-xs mb-2">
                    <span className="font-semibold text-secondary">Ketersediaan Produk Koperasi Anda:</span>
                    <ul className="list-disc pl-4 mt-1 text-[11px] text-muted-foreground">
                      {myComms.slice(0, 3).map(c => (
                        <li key={c.comm_id}>{c.comm_name} ({c.comm_qty} {c.comm_unit})</li>
                      ))}
                      {myComms.length > 3 && <li>+ {myComms.length - 3} lainnya</li>}
                      {myComms.length === 0 && <li>Tidak ada data produk</li>}
                    </ul>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })()}
      </MapContainer>
    </div>
  );
}
