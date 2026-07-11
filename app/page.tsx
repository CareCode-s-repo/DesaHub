"use client";

import { useState, useEffect } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/context/app-context";
import { initialCoops } from "@/lib/data";
import { Activity, Box, MapPin, Network, Sparkles, AlertCircle } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useAuth } from "@/context/auth-context";

const MapWithNoSSR = dynamic(() => import("@/components/features/map-component"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[350px] w-full items-center justify-center rounded-lg border bg-muted">
      <p className="text-muted-foreground animate-pulse">Memuat Peta...</p>
    </div>
  ),
});

export default function Home() {
  const { coop } = useAuth();
  const [dashboardData, setDashboardData] = useState<any>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("desahub_access_token") || "";
        const response = await fetch("https://spiffy-spectator-deceit.ngrok-free.dev/dashboard/home", {
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
            "ngrok-skip-browser-warning": "true"
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setDashboardData(data);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight text-primary">Dashboard Koperasi</h2>
        <p className="text-muted-foreground">Ringkasan aktivitas ekosistem Koperasi DesaHub.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Identitas Koperasi</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold truncate" title={coop?.name}>{coop?.name || "Koperasi Anda"}</div>
            <p className="text-xs text-muted-foreground">{coop?.coop_no || "-"}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Produk Terdaftar</CardTitle>
            <Box className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData?.total_products || 0}</div>
            <p className="text-xs text-muted-foreground">Macam komoditas tersedia</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mitra Koperasi (Ekosistem)</CardTitle>
            <Network className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData?.total_active_cooperatives || 0}</div>
            <p className="text-xs text-muted-foreground">Koperasi yang saling terhubung</p>
          </CardContent>
        </Card>
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-primary">Sistem AI Aktif</CardTitle>
            <Sparkles className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-primary flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
              </span>
              Forecasting ON
            </div>
            <p className="text-xs text-muted-foreground mt-1">Siap memprediksi pasar</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-5">
          <CardHeader>
            <CardTitle>Peta Lokasi Koperasi</CardTitle>
            <CardDescription>
              Lokasi spesifik dan profil stok yang Anda kelola saat ini.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full">
              <MapWithNoSSR />
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-2 bg-gradient-to-br from-primary to-secondary text-white border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-white">Akses Cepat</CardTitle>
            <CardDescription className="text-white/80">
              Gunakan fitur utama DesaHub
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Link href="/forecasting" className="flex items-center justify-between rounded-lg bg-white/10 p-4 transition hover:bg-white/20 h-full group">
              <div className="flex flex-col h-full justify-center">
                <p className="font-semibold text-white text-lg">Village Forecasting</p>
                <p className="text-sm text-white/70 mt-2">Masuk ke modul AI dan lihat prediksi Demand & Revenue komoditas desa secara real-time.</p>
              </div>
              <Activity className="h-8 w-8 text-white group-hover:scale-110 transition-transform ml-2" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
