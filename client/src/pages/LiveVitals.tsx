import { useState, useEffect } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { useApp } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Area, AreaChart, ResponsiveContainer, YAxis, XAxis, CartesianGrid, Tooltip } from "recharts";
import { Activity, Heart, Droplets, Wind, Play, Pause } from "lucide-react";

export default function LiveVitals() {
  const { vitals, isWatchConnected, toggleWatchConnection, isStreamPaused, toggleStreamPause } = useApp();
  const [dataPoints, setDataPoints] = useState<{ time: string; hr: number; glucose: number }[]>([]);
  // Removed local isPaused state

  // Generate real-time data
  useEffect(() => {
    if (!isWatchConnected || isStreamPaused) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour12: false, minute: "2-digit", second: "2-digit" });

      setDataPoints(prev => {
        const newPoint = {
          time: timeStr,
          hr: 60 + Math.random() * 40, // Random HR between 60-100
          glucose: 90 + Math.random() * 30, // Random Glucose between 90-120
        };
        const newData = [...prev, newPoint];
        if (newData.length > 20) newData.shift(); // Keep last 20 points
        return newData;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isWatchConnected, isStreamPaused]);

  const getVital = (type: string) => vitals.find(v => v.type === type);
  const heartRate = getVital("heart_rate");
  const bp = getVital("blood_pressure");
  const glucose = getVital("glucose");
  const oxygen = getVital("oxygen");

  return (
    <MobileLayout title="Live Vitals Monitor">
      <div className="space-y-6">

        {/* Connection Status */}
        <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Activity className="text-green-400 h-5 w-5" />
              Sensor Status
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              {isWatchConnected ? (isStreamPaused ? "Telemetry Paused" : "Receiving live telemetry") : "Sensor disconnected"}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              size="icon"
              variant="secondary"
              className="rounded-full bg-white/10 hover:bg-white/20 text-white border-none"
              onClick={toggleStreamPause}
              disabled={!isWatchConnected}
            >
              {isStreamPaused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
            </Button>
            <Button
              variant={isWatchConnected ? "destructive" : "default"}
              onClick={toggleWatchConnection}
              className={isWatchConnected ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"}
            >
              {isWatchConnected ? "Disconnect" : "Connect Patch"}
            </Button>
          </div>
        </div>

        {/* ECG / Heart Rate Graph */}
        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2 bg-slate-50/50 border-b border-slate-100">
            <div className="space-y-1">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Heart className="h-4 w-4 text-red-500 animate-pulse" /> Heart Rate History
              </CardTitle>
              <p className="text-xs text-slate-500">Real-time BPM tracking</p>
            </div>
            <div className="text-2xl font-bold text-slate-900">{Math.round(Number(heartRate?.value || 0))} <span className="text-sm text-slate-400 font-normal">BPM</span></div>
          </CardHeader>
          <CardContent className="p-0 h-[200px] w-full bg-white relative">
            {!isWatchConnected && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-10 text-slate-400 text-sm">
                Connect patch to view live data
              </div>
            )}
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dataPoints}>
                <defs>
                  <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" hide />
                <YAxis domain={['auto', 'auto']} hide />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Area
                  type="monotone"
                  dataKey="hr"
                  stroke="#ef4444"
                  strokeWidth={3}
                  fill="url(#colorHr)"
                  animationDuration={500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Glucose Graph */}
        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2 bg-slate-50/50 border-b border-slate-100">
            <div className="space-y-1">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Droplets className="h-4 w-4 text-blue-500" /> Glucose Trends
              </CardTitle>
              <p className="text-xs text-slate-500">Continuous monitoring (CGM)</p>
            </div>
            <div className="text-2xl font-bold text-slate-900">{Math.round(Number(glucose?.value || 0))} <span className="text-sm text-slate-400 font-normal">mg/dL</span></div>
          </CardHeader>
          <CardContent className="p-0 h-[150px] w-full bg-white relative">
            {!isWatchConnected && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-10 text-slate-400 text-sm">
                Connect patch to view live data
              </div>
            )}
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dataPoints}>
                <defs>
                  <linearGradient id="colorGl" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <YAxis domain={['auto', 'auto']} hide />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Area
                  type="monotone"
                  dataKey="glucose"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fill="url(#colorGl)"
                  animationDuration={500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-slate-50 border-none shadow-sm">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <div className="mb-2 p-2 bg-white rounded-full shadow-sm text-emerald-500">
                <Activity className="h-5 w-5" />
              </div>
              <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Blood Pressure</span>
              <span className="text-xl font-bold text-slate-900 mt-1">{bp?.value}</span>
              <span className="text-[10px] text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded-sm mt-2">Normal Range</span>
            </CardContent>
          </Card>

          <Card className="bg-slate-50 border-none shadow-sm">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <div className="mb-2 p-2 bg-white rounded-full shadow-sm text-cyan-500">
                <Wind className="h-5 w-5" />
              </div>
              <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Oxygen (SpO2)</span>
              <span className="text-xl font-bold text-slate-900 mt-1">{oxygen?.value} %</span>
              <span className="text-[10px] text-cyan-600 bg-cyan-100 px-1.5 py-0.5 rounded-sm mt-2">Excellent</span>
            </CardContent>
          </Card>
        </div>

      </div>
    </MobileLayout>
  );
}
