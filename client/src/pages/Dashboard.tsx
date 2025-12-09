import { motion } from "framer-motion";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { useApp } from "@/lib/context";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Activity, Heart, Droplets, Moon, Wind, CheckCircle2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const { user, vitals, isWatchConnected, toggleWatchConnection } = useApp();
  const { toast } = useToast();

  const getVital = (type: string) => vitals.find(v => v.type === type);
  const heartRate = getVital("heart_rate");
  const bp = getVital("blood_pressure");
  const glucose = getVital("glucose");
  const oxygen = getVital("oxygen");
  const sleep = getVital("sleep");

  return (
    <MobileLayout>
      <div className="space-y-6">
        
        {/* Welcome Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              Hello, {user?.name?.split(' ')[0] || "John"} <span className="text-2xl animate-wave">👋</span>
            </h1>
            <p className="text-slate-500">Your health looks great today!</p>
          </div>
          <div 
             onClick={toggleWatchConnection}
             className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
               isWatchConnected ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"
             }`}
          >
            <div className={`w-2 h-2 rounded-full ${isWatchConnected ? "bg-green-500 animate-pulse" : "bg-slate-400"}`} />
            {isWatchConnected ? "Connected" : "Disconnected"}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-2 gap-4">
          
          {/* Health Score - Large Card */}
          <Card className="col-span-1 row-span-2 border-none shadow-sm flex flex-col justify-between overflow-hidden relative">
            <CardContent className="p-5 flex flex-col items-center justify-center h-full relative z-10">
              <h3 className="text-sm font-semibold text-slate-900 mb-4 self-start">Overall Health</h3>
              
              <div className="relative w-32 h-32 flex items-center justify-center">
                {/* Simple SVG Circular Progress */}
                <svg className="transform -rotate-90 w-full h-full">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#f1f5f9"
                    strokeWidth="12"
                    fill="transparent"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#10b981"
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray="351.86"
                    strokeDashoffset="35.18" // 90% filled
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-slate-900">92</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Health Score</span>
                </div>
              </div>
              
              <p className="text-xs text-slate-400 text-center mt-4">Daily Score</p>
            </CardContent>
          </Card>

          {/* Glucose - Blue Card */}
          <Card className="col-span-1 border-none shadow-sm bg-blue-500 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
              <Droplets className="w-16 h-16" />
            </div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                 <div className="text-xs font-medium opacity-90 flex items-center gap-1">
                   <Droplets className="w-3 h-3" /> Glucose
                 </div>
              </div>
              <div className="mt-2">
                 <span className="text-3xl font-bold">{glucose?.value}</span>
                 <span className="text-sm opacity-80 ml-1">mg/dL</span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <Badge variant="secondary" className="bg-white/20 text-white border-none hover:bg-white/30 text-[10px] h-5 px-1.5">
                  Normal
                </Badge>
                <span className="text-[10px] opacity-70">Sweat Patch</span>
              </div>
            </CardContent>
          </Card>

          {/* Heart Rate */}
          <Card className="col-span-1 border-none shadow-sm hover:shadow-md transition-all">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-500">Heart Rate</span>
                <Heart className={`w-4 h-4 text-red-500 ${isWatchConnected ? 'animate-pulse' : ''}`} fill={isWatchConnected ? "currentColor" : "none"} />
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-bold text-slate-900">{heartRate?.value}</span>
                <span className="text-xs text-slate-400">BPM</span>
              </div>
              <div className="mt-2 text-[10px] text-slate-400 bg-slate-50 inline-block px-1.5 py-0.5 rounded-sm">
                - 0% vs last week
              </div>
            </CardContent>
          </Card>

          {/* Blood Pressure */}
          <Card className="col-span-1 border-none shadow-sm hover:shadow-md transition-all">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-500">Blood Pressure</span>
                <Activity className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-bold text-slate-900">{bp?.value}</span>
                <span className="text-xs text-slate-400">mmHg</span>
              </div>
              <div className="mt-2 text-[10px] text-emerald-600 bg-emerald-50 inline-block px-1.5 py-0.5 rounded-sm">
                ↓ 2% vs last week
              </div>
            </CardContent>
          </Card>

          {/* Oxygen Level */}
          <Card className="col-span-1 border-none shadow-sm hover:shadow-md transition-all">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-500">Oxygen Level</span>
                <Wind className="w-4 h-4 text-cyan-500" />
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-bold text-slate-900">{oxygen?.value}</span>
                <span className="text-xs text-slate-400">%</span>
              </div>
              <div className="mt-2 text-[10px] text-slate-400 bg-slate-50 inline-block px-1.5 py-0.5 rounded-sm">
                98-100% Normal
              </div>
            </CardContent>
          </Card>

          {/* Sleep Quality */}
          <Card className="col-span-1 border-none shadow-sm hover:shadow-md transition-all">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-500">Sleep Quality</span>
                <Moon className="w-4 h-4 text-indigo-500" />
              </div>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-bold text-slate-900">{sleep?.value}</span>
                <span className="text-xs text-slate-400">HRS</span>
              </div>
              <div className="mt-2 text-[10px] text-orange-600 bg-orange-50 inline-block px-1.5 py-0.5 rounded-sm">
                ↓ 1.5h vs last week
              </div>
            </CardContent>
          </Card>

        </div>

        {/* AI Assistant Banner */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
             <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
               <CheckCircle2 className="h-6 w-6" />
             </div>
             <div>
               <h4 className="font-semibold text-slate-900">AI Health Assistant</h4>
               <p className="text-xs text-slate-500">Simple explanations of your data</p>
             </div>
          </div>
          <Button 
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 rounded-full px-6"
            onClick={() => toast({
              title: "AI Analysis Complete",
              description: "Your vitals are stable. Sleep duration is low; try going to bed 30 mins earlier.",
              className: "bg-white border-l-4 border-blue-500"
            })}
          >
            Check Effectiveness
          </Button>
        </div>

      </div>
    </MobileLayout>
  );
}
