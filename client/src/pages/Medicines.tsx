import { useState } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { useApp } from "@/lib/context";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pill, Trash2, BellRing, Sparkles, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Medicines() {
  const { medicines, addMedicine, removeMedicine } = useApp();
  const [newMed, setNewMed] = useState({ name: "", dosage: "", frequency: "Daily", time: "08:00" });
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const handleAdd = () => {
    addMedicine(newMed);
    setOpen(false);
    setNewMed({ name: "", dosage: "", frequency: "Daily", time: "08:00" });
  };

  const checkEffectiveness = () => {
    toast({
      title: "AI Analysis",
      description: "Based on your adherence, Metformin effectiveness is at 94%. Keep it up!",
      className: "bg-green-50 border-green-200 text-green-800",
    });
  };

  return (
    <MobileLayout title="Medicine Cabinet">
      <div className="p-4 space-y-6">
        
        {/* AI Effectiveness Check */}
        <Card className="bg-linear-to-r from-teal-500 to-emerald-600 text-white border-none shadow-lg">
          <CardContent className="p-4 flex items-center justify-between">
             <div>
               <h3 className="font-semibold text-lg">Effectiveness Check</h3>
               <p className="text-white/80 text-sm">Analyze your medicine impact</p>
             </div>
             <Button variant="secondary" size="sm" onClick={checkEffectiveness} className="bg-white/20 hover:bg-white/30 text-white border-none">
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
                 <Button size="sm" variant="outline">Add New</Button>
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
                        onChange={(e) => setNewMed({...newMed, name: e.target.value})}
                        placeholder="e.g. Lisinopril" 
                      />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                       <Label>Dosage</Label>
                       <Input 
                          value={newMed.dosage} 
                          onChange={(e) => setNewMed({...newMed, dosage: e.target.value})}
                          placeholder="10mg" 
                        />
                     </div>
                     <div className="space-y-2">
                       <Label>Time</Label>
                       <Input 
                          type="time"
                          value={newMed.time} 
                          onChange={(e) => setNewMed({...newMed, time: e.target.value})}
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
            <Card key={med.id} className="border-none shadow-sm hover:shadow-md transition-shadow group">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                    <Pill className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{med.name}</h4>
                    <p className="text-sm text-slate-500">{med.dosage} • {med.frequency} at {med.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                   <Button size="icon" variant="ghost" className="text-slate-400 hover:text-red-500" onClick={() => removeMedicine(med.id)}>
                     <Trash2 className="h-4 w-4" />
                   </Button>
                   <Button size="icon" variant="ghost" className="text-slate-400 hover:text-blue-500" onClick={() => toast({ title: "Reminder Test", description: "🔔 Ring Ring! Time to take meds!" })}>
                     <BellRing className="h-4 w-4" />
                   </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Advice Section */}
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <h4 className="font-medium text-blue-800 flex items-center gap-2 mb-2">
            <Check className="h-4 w-4" /> Hydration & Sleep
          </h4>
          <p className="text-sm text-blue-600 leading-relaxed">
            With your current medication, it's important to drink at least 8 glasses of water daily. 
            Try to maintain a consistent sleep schedule of 7-8 hours for optimal effectiveness.
          </p>
        </div>

      </div>
    </MobileLayout>
  );
}
