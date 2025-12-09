import { motion } from "framer-motion";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { useApp } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Activity, Heart, Droplets, Watch, Battery, RefreshCw } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, YAxis } from "recharts";

const data = [
  { time: "10:00", hr: 65 },
  { time: "10:05", hr: 68 },
  { time: "10:10", hr: 72 },
  { time: "10:15", hr: 70 },
  { time: "10:20", hr: 75 },
  { time: "10:25", hr: 71 },
  { time: "10:30", hr: 69 },
];

export default function Dashboard() {
  const { vitals, isWatchConnected, toggleWatchConnection } = useApp();

  const getVital = (type: string) => vitals.find(v => v.type === type);
  const heartRate = getVital("heart_rate");
  const bp = getVital("blood_pressure");
  const glucose = getVital("glucose");

  return (
    <MobileLayout>
      <div className="p-4 space-y-6">
        
        {/* Watch Connection Status */}
        <div className="bg-slate-900 rounded-2xl p-4 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full ${isWatchConnected ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-slate-400'}`}>
                <Watch className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-medium">Patch Sensor</h3>
                <p className="text-xs text-slate-400 flex items-center gap-1">
                  {isWatchConnected ? (
                    <><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Live Stream</>
                  ) : (
                    "Disconnected"
                  )}
                </p>
              </div>
            </div>
            <Button 
              size="sm" 
              variant={isWatchConnected ? "destructive" : "secondary"}
              onClick={toggleWatchConnection}
              className="text-xs h-8"
            >
              {isWatchConnected ? "Disconnect" : "Connect"}
            </Button>
          </div>
          {isWatchConnected && (
            <div className="mt-4 flex items-center gap-4 text-xs text-slate-400 border-t border-white/10 pt-3">
              <div className="flex items-center gap-1"><Battery className="h-3 w-3" /> 84%</div>
              <div className="flex items-center gap-1"><RefreshCw className="h-3 w-3 animate-spin" /> Syncing...</div>
            </div>
          )}
        </div>

        {/* Live Vitals Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Heart Rate */}
          <motion.div 
            whileTap={{ scale: 0.98 }}
            className="col-span-2 sm:col-span-1"
          >
            <Card className="border-none shadow-soft hover:shadow-lg transition-shadow overflow-hidden relative">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">Heart Rate</CardTitle>
                <Heart className={`h-4 w-4 text-red-500 ${isWatchConnected ? 'animate-pulse' : ''}`} fill="currentColor" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold flex items-baseline gap-1">
                  {heartRate?.value} <span className="text-sm font-normal text-slate-400">BPM</span>
                </div>
                {/* Mini Graph */}
                <div className="h-[60px] w-full mt-2 -ml-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="hr" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorHr)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Blood Pressure */}
          <motion.div whileTap={{ scale: 0.98 }}>
            <Card className="border-none shadow-soft h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">Blood Pressure</CardTitle>
                <Activity className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mt-2">{bp?.value}</div>
                <p className="text-xs text-slate-400 mt-1">mmHg</p>
                <Badge variant="outline" className="mt-3 bg-green-50 text-green-700 border-green-200">Normal</Badge>
              </CardContent>
            </Card>
          </motion.div>

          {/* Glucose */}
          <motion.div whileTap={{ scale: 0.98 }}>
            <Card className="border-none shadow-soft h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">Glucose</CardTitle>
                <Droplets className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mt-2">{glucose?.value}</div>
                <p className="text-xs text-slate-400 mt-1">mg/dL</p>
                <Badge variant="outline" className="mt-3 bg-orange-50 text-orange-700 border-orange-200">Pre-meal</Badge>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* AI Insight Card */}
        <Card className="bg-linear-to-br from-indigo-500 to-purple-600 text-white border-none shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              ✨ AI Health Insight
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="opacity-90 leading-relaxed">
              Your heart rate variability indicates good recovery today. 
              Based on your glucose levels, consider a lighter lunch with complex carbs.
            </p>
            <Button variant="secondary" className="mt-4 w-full bg-white/20 hover:bg-white/30 text-white border-none">
              View Detailed Analysis
            </Button>
          </CardContent>
        </Card>

      </div>
    </MobileLayout>
  );
}
