"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer 
} from "recharts";
import { Lightbulb, Loader2 } from "lucide-react";

export default function ForecastingPage() {
  const [benchmarkData, setBenchmarkData] = useState<any[]>([]);
  const [forecastDemandData, setForecastDemandData] = useState<any[]>([]);
  const [forecastRevenueData, setForecastRevenueData] = useState<any[]>([]);
  const [forecastInsights, setForecastInsights] = useState<any>(null);
  const [stockRecommendations, setStockRecommendations] = useState<any[]>([]);
  
  const [isBenchmarkLoading, setIsBenchmarkLoading] = useState(true);
  const [isForecastLoading, setIsForecastLoading] = useState(true);
  const [isRecommendLoading, setIsRecommendLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("desahub_access_token") || "";
    const headers = { 
      "Content-Type": "application/json", 
      "Authorization": `Bearer ${token}`,
      "ngrok-skip-browser-warning": "true"
    };

    const fetchBenchmarkData = async () => {
      setIsBenchmarkLoading(true);
      try {
        const [stockRes, demandRes] = await Promise.all([
          fetch("https://spiffy-spectator-deceit.ngrok-free.dev/analysis/stock-trend", { headers }),
          fetch("https://spiffy-spectator-deceit.ngrok-free.dev/analysis/demand-trend", { headers })
        ]);

        if (stockRes.ok && demandRes.ok) {
          const stockData = await stockRes.json();
          const demandData = await demandRes.json();

          const combinedData = stockData.data.map((stockItem: any) => {
            const demandItem = demandData.data.find((d: any) => d.product_id === stockItem.product_id);
            let lastMonthDemand = 0;
            let thisMonthDemand = 0;

            if (demandItem && demandItem.trends) {
              const juneData = demandItem.trends.find((t: any) => t.month_code === "2026-06");
              const julyData = demandItem.trends.find((t: any) => t.month_code === "2026-07");
              
              if (juneData) lastMonthDemand = (juneData.net_profit || 0) / 1000;
              if (julyData) thisMonthDemand = (julyData.net_profit || 0) / 1000;
            }

            return {
              produk: stockItem.product_name,
              lastMonthStock: stockItem.stock_june,
              thisMonthStock: stockItem.stock_july,
              lastMonthDemand: lastMonthDemand,
              thisMonthDemand: thisMonthDemand
            };
          });

          setBenchmarkData(combinedData);
        }
      } catch (error) {
        console.error("Error fetching benchmark data:", error);
      } finally {
        setIsBenchmarkLoading(false);
      }
    };

    const fetchForecastData = async () => {
      setIsForecastLoading(true);
      try {
        const forecastRes = await fetch("https://spiffy-spectator-deceit.ngrok-free.dev/analysis/forecasting", { headers });
        if (forecastRes.ok) {
          const forecastData = await forecastRes.json();
          
          if (forecastData.actual_demand || forecastData.predicted_demand) {
            const actualArr = forecastData.actual_demand || [];
            const predictArr = forecastData.predicted_demand || [];
            
            const totalLen = actualArr.length + predictArr.length;
            const mappedDemand = Array.from({ length: totalLen }).map((_, idx) => {
              const isActual = idx < actualArr.length;
              const isConnectionPoint = idx === actualArr.length - 1;
              const isForecast = idx >= actualArr.length;

              return {
                week: `Minggu ${idx + 1}`,
                actual: isActual ? actualArr[idx] : undefined,
                forecast: isConnectionPoint ? actualArr[idx] : (isForecast ? predictArr[idx - actualArr.length] : undefined)
              };
            });
            setForecastDemandData(mappedDemand);
          }

          if (forecastData.actual_revenue || forecastData.predicted_revenue) {
            const actualArr = forecastData.actual_revenue || [];
            const predictArr = forecastData.predicted_revenue || [];
            
            const totalLen = actualArr.length + predictArr.length;
            const mappedRevenue = Array.from({ length: totalLen }).map((_, idx) => {
              const isActual = idx < actualArr.length;
              const isConnectionPoint = idx === actualArr.length - 1;
              const isForecast = idx >= actualArr.length;

              return {
                week: `Minggu ${idx + 1}`,
                actual: isActual ? actualArr[idx] : undefined,
                forecast: isConnectionPoint ? actualArr[idx] : (isForecast ? predictArr[idx - actualArr.length] : undefined)
              };
            });
            setForecastRevenueData(mappedRevenue);
          }

          if (forecastData.insights) {
            setForecastInsights(forecastData.insights);
          }
        }
      } catch (error) {
        console.error("Error fetching forecast data:", error);
      } finally {
        setIsForecastLoading(false);
      }
    };

    const fetchRecommendData = async () => {
      setIsRecommendLoading(true);
      try {
        const recommendRes = await fetch("https://spiffy-spectator-deceit.ngrok-free.dev/analysis/stock-recommendation", { headers });
        if (recommendRes.ok) {
          const recData = await recommendRes.json();
          if (recData.recommendations) {
            setStockRecommendations(recData.recommendations);
          }
        }
      } catch (error) {
        console.error("Error fetching recommendation data:", error);
      } finally {
        setIsRecommendLoading(false);
      }
    };

    fetchBenchmarkData();
    fetchForecastData();
    fetchRecommendData();
  }, []);

  return (
    <div className="space-y-10">
      {/* ----------------- BENCHMARK SECTION ----------------- */}
      <section className="space-y-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-bold tracking-tight text-primary">Benchmark (Bulan Ini vs Bulan Lalu)</h2>
          <p className="text-muted-foreground">Perbandingan performa stok dan permintaan antar bulan untuk evaluasi tren.</p>
        </div>

        {isBenchmarkLoading ? (
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-muted-foreground">Memuat data benchmark...</span>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {/* Stok Benchmark */}
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Stok Produk</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="w-full overflow-x-auto pb-4 custom-scrollbar">
                  <div className="h-[350px]" style={{ minWidth: `${Math.max(700, benchmarkData.length * 150)}px` }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={benchmarkData} margin={{ top: 20, right: 30, left: 0, bottom: 80 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="produk" angle={-35} textAnchor="end" interval={0} height={100} tick={{ fontSize: 12, dy: 10 }} />
                        <YAxis />
                        <Tooltip cursor={{ fill: 'transparent' }} />
                        <Legend verticalAlign="top" height={36} />
                        <Bar dataKey="thisMonthStock" name="Bulan Ini" fill="#055159" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="lastMonthStock" name="Bulan Lalu" fill="#58A673" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Demand Benchmark */}
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Demand / Profit</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="w-full overflow-x-auto pb-4 custom-scrollbar">
                  <div className="h-[350px]" style={{ minWidth: `${Math.max(700, benchmarkData.length * 150)}px` }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={benchmarkData} margin={{ top: 20, right: 30, left: 0, bottom: 80 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="produk" angle={-35} textAnchor="end" interval={0} height={100} tick={{ fontSize: 12, dy: 10 }} />
                        <YAxis tickFormatter={(value) => `${value}k`} />
                        <Tooltip cursor={{ fill: 'transparent' }} formatter={(value: any) => `Rp ${Number(value || 0).toLocaleString()}k`} />
                        <Legend verticalAlign="top" height={36} />
                        <Bar dataKey="thisMonthDemand" name="Bulan Ini" fill="#055159" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="lastMonthDemand" name="Bulan Lalu" fill="#58A673" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </section>

      {/* ----------------- FORECASTING SECTION ----------------- */}
      <section className="space-y-6 pt-4 border-t">
        <div className="flex flex-col gap-2 items-center text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary">Village Forecasting</h2>
          <p className="text-muted-foreground">Analisis prediksi stok, Demand dan Revenue produk untuk 1 bulan ke depan.</p>
        </div>

        <Tabs defaultValue="demand" className="w-full">
          <div className="flex justify-center mb-6">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="stok">Stok Produk</TabsTrigger>
              <TabsTrigger value="demand">Demand</TabsTrigger>
              <TabsTrigger value="revenue">Revenue</TabsTrigger>
            </TabsList>
          </div>

          {/* TAB: Stok Produk */}
          <TabsContent value="stok">
            {isRecommendLoading ? (
              <div className="flex h-64 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2 text-muted-foreground">Menganalisis rekomendasi stok...</span>
              </div>
            ) : stockRecommendations.length === 0 ? (
               <Card className="max-w-4xl mx-auto bg-primary/5 border-primary/20">
                 <CardContent className="text-center p-8 text-muted-foreground">Tidak ada rekomendasi stok saat ini.</CardContent>
               </Card>
            ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                 {stockRecommendations.map((rec, idx) => (
                   <Card key={idx} className="w-full bg-primary/5 border-primary/20 flex flex-col hover:border-primary/40 transition-colors shadow-sm">
                     <CardHeader className="text-center pb-2">
                       <CardTitle className="flex justify-center items-center gap-2 text-primary text-base leading-tight">
                         <Lightbulb className="h-5 w-5 text-secondary shrink-0" /> 
                         <span>{rec.insights?.title || "Insight & Analysis"}</span>
                       </CardTitle>
                     </CardHeader>
                     <CardContent className="space-y-4 text-center px-4 pb-6 flex-1 flex flex-col">
                       <div className="flex flex-col gap-2 mb-2">
                         {rec.product_name && (
                           <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 px-2 py-1 text-xs justify-center whitespace-normal text-center">
                             📦 Produk: {rec.product_name}
                           </Badge>
                         )}
                         {rec.timeframe && (
                           <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 px-2 py-1 text-xs justify-center whitespace-normal text-center">
                             ⏳ Kritis: {rec.timeframe}
                           </Badge>
                         )}
                         {rec.target_coop_name && (
                           <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/20 px-2 py-1 text-xs justify-center whitespace-normal text-center">
                             🤝 Mitra: {rec.target_coop_name}
                           </Badge>
                         )}
                       </div>
                       <div className="bg-background/50 p-3 rounded-md">
                         <p className="text-sm font-medium text-foreground/90 leading-relaxed">
                           {rec.insights?.analysis_text}
                         </p>
                       </div>
                       <p className="text-xs text-muted-foreground mt-auto pt-2">
                         {rec.insights?.recommendation_text}
                       </p>
                     </CardContent>
                   </Card>
                 ))}
               </div>
            )}
          </TabsContent>

          {/* TAB: Demand */}
          <TabsContent value="demand" className="grid gap-6 md:grid-cols-3">
            {isForecastLoading ? (
              <div className="col-span-3 flex h-64 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2 text-muted-foreground">Memuat data prediksi demand...</span>
              </div>
            ) : (
              <>
                <Card className="col-span-2">
                  <CardHeader>
                    <CardTitle>Prediksi Demand (Permintaan)</CardTitle>
                    <CardDescription>Tren aktual bulan ini dan prediksi bulan depan</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={forecastDemandData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="week" tick={{ fontSize: 12 }} interval={0} angle={-25} textAnchor="end" />
                          <YAxis />
                          <Tooltip />
                          <Legend verticalAlign="top" height={36}/>
                          <Line type="monotone" dataKey="actual" name="Aktual (Bulan Ini)" stroke="#055159" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                          <Line type="monotone" dataKey="forecast" name="Prediksi (Masa Depan)" stroke="#58A673" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4 }} activeDot={{ r: 6 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
                <Card className="col-span-1 bg-primary/5 border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2 text-primary">
                      <Lightbulb className="h-5 w-5 text-secondary" /> Insight & Analysis
                    </CardTitle>
                    <CardDescription>Demand (Prediksi)</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm text-foreground/80">
                    <p>
                      <strong>{forecastInsights?.demand_title || "Analisis Demand"}</strong>: {forecastInsights?.demand_analysis || "Memuat analisis..."}
                    </p>
                    <p>
                      <strong>Rekomendasi:</strong> {forecastInsights?.demand_recommendation || "Memuat rekomendasi..."}
                    </p>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>

          {/* TAB: Revenue */}
          <TabsContent value="revenue" className="grid gap-6 md:grid-cols-3">
            {isForecastLoading ? (
              <div className="col-span-3 flex h-64 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2 text-muted-foreground">Memuat data prediksi revenue...</span>
              </div>
            ) : (
              <>
                <Card className="col-span-2">
                  <CardHeader>
                    <CardTitle>Prediksi Revenue (Pendapatan)</CardTitle>
                    <CardDescription>Tren aktual bulan ini dan prediksi bulan depan</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={forecastRevenueData} margin={{ top: 20, right: 30, left: 30, bottom: 20 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="week" tick={{ fontSize: 12 }} interval={0} angle={-25} textAnchor="end" />
                          <YAxis tickFormatter={(val) => `Rp ${val / 1000000}M`} />
                          <Tooltip formatter={(value: any) => `Rp ${Number(value || 0).toLocaleString()}`} />
                          <Legend verticalAlign="top" height={36}/>
                          <Line type="monotone" dataKey="actual" name="Aktual (Bulan Ini)" stroke="#055159" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                          <Line type="monotone" dataKey="forecast" name="Prediksi (Masa Depan)" stroke="#F59E0B" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4 }} activeDot={{ r: 6 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
                <Card className="col-span-1 bg-primary/5 border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2 text-primary">
                      <Lightbulb className="h-5 w-5 text-secondary" /> Insight & Analysis
                    </CardTitle>
                    <CardDescription>Revenue (Prediksi)</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm text-foreground/80">
                    <p>
                      <strong>{forecastInsights?.revenue_title || "Analisis Revenue"}</strong>: {forecastInsights?.revenue_analysis || "Memuat analisis..."}
                    </p>
                    <p>
                      <strong>Rekomendasi:</strong> {forecastInsights?.revenue_recommendation || "Memuat rekomendasi..."}
                    </p>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>

        </Tabs>
      </section>
    </div>
  );
}
