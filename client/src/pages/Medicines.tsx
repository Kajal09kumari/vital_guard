import { useState } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { useApp } from "@/lib/context";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pill, Trash2, BellRing, Sparkles, Check, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function Medicines() {
  const { medicines, addMedicine, removeMedicine, addNotification } = useApp();
  const [newMed, setNewMed] = useState({ name: "", dosage: "", frequency: "Daily", time: "08:00" });
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const handleAdd = () => {
    addMedicine(newMed);
    setOpen(false);
    setNewMed({ name: "", dosage: "", frequency: "Daily", time: "08:00" });
  };

  const checkEffectiveness = async () => {
    try {
      const res = await fetch("/api/analyze-medicines", { method: "POST" });
      const data = await res.json();
      toast({
        title: "AI Analysis",
        description: data.result,
        className: "bg-green-50 border-green-200 text-green-800",
      });
    } catch (e) {
      toast({
        title: "Analysis Failed",
        description: "Could not complete analysis at this time.",
        variant: "destructive",
      });
    }
  };

  const handleBellClick = (medName: string) => {
    // Open a notification dialog/sheet or simple toast as requested
    // The user said "reminder bell icon is not opening", so let's make it interactive
    addNotification(`Reminder: Time to take ${medName}`);
    toast({
      title: "Reminder Set",
      description: `You will be notified to take ${medName} at the scheduled time.`,
    });
  };

  return (
    <MobileLayout title="Medicine Cabinet">
      <div className="space-y-6">

        {/* AI Effectiveness Check */}
        <Card className="bg-linear-to-r from-teal-500 to-emerald-600 text-white border-none shadow-lg">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-lg">Effectiveness Check</h3>
              <p className="text-white/80 text-sm">Analyze your medicine impact</p>
            </div>
            <Button variant="secondary" size="sm" onClick={checkEffectiveness} className="bg-white/20 hover:bg-white/30 text-white border-none shadow-none">
              <Sparkles className="mr-2 h-4 w-4" /> Analyze
            </Button>
          </CardContent>
        </Card>

        {/* List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="font-semibold text-slate-900">Your Prescriptions</h3>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button size="sm" variant="outline" className="bg-white hover:bg-slate-50">Add New</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Medicine</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Medicine Name</Label>
                    <Input
                      value={newMed.name}
                      onChange={(e) => setNewMed({ ...newMed, name: e.target.value })}
                      placeholder="e.g. Lisinopril"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Dosage</Label>
                      <Input
                        value={newMed.dosage}
                        onChange={(e) => setNewMed({ ...newMed, dosage: e.target.value })}
                        placeholder="10mg"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Time</Label>
                      <Input
                        type="time"
                        value={newMed.time}
                        onChange={(e) => setNewMed({ ...newMed, time: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAdd} className="w-full">Save Medicine</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {medicines.map((med) => (
            <Card key={med.id} className="border-none shadow-sm hover:shadow-md transition-shadow group bg-white">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
                    <Pill className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{med.name}</h4>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <span className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">{med.dosage}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {med.time}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {/* Interactive Bell Icon */}
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button size="icon" variant="ghost" className="text-slate-400 hover:text-blue-500 hover:bg-blue-50">
                        <BellRing className="h-4 w-4" />
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="bottom" className="rounded-t-3xl h-[40%]">
                      <SheetHeader>
                        <SheetTitle>Reminder Settings: {med.name}</SheetTitle>
                        <SheetDescription>
                          Configure when you want to be reminded.
                        </SheetDescription>
                      </SheetHeader>
                      <div className="py-6 space-y-4">
                        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Daily Reminder</span>
                          <Button size="sm" onClick={() => handleBellClick(med.name)}>Test Ring</Button>
                        </div>
                        <p className="text-xs text-slate-500 text-center">Next reminder at {med.time} today</p>
                      </div>
                    </SheetContent>
                  </Sheet>

                  <Button size="icon" variant="ghost" className="text-slate-400 hover:text-red-500 hover:bg-red-50" onClick={() => removeMedicine(med.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Advice Section */}
        <div className="bg-blue-50 rounded-xl p-5 border border-blue-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Sparkles className="w-24 h-24 text-blue-900" />
          </div>
          <h4 className="font-semibold text-blue-900 flex items-center gap-2 mb-2 relative z-10">
            <Check className="h-4 w-4" /> Hydration & Sleep
          </h4>
          <p className="text-sm text-blue-700 leading-relaxed relative z-10">
            With your current medication, it's important to drink at least 8 glasses of water daily.
            Try to maintain a consistent sleep schedule of 7-8 hours for optimal effectiveness.
          </p>
        </div>

      </div>
    </MobileLayout>
  );
}
