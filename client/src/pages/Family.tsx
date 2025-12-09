import { useState } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { useApp } from "@/lib/context";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserPlus, Trash2, Shield } from "lucide-react";

export default function Family() {
  const { familyMembers, addFamilyMember, removeFamilyMember } = useApp();
  const [newMember, setNewMember] = useState({ name: "", relation: "" });
  const [open, setOpen] = useState(false);

  const handleAdd = () => {
    addFamilyMember({ ...newMember, permissions: { viewVitals: true, viewReports: false, viewMedicines: true } });
    setOpen(false);
    setNewMember({ name: "", relation: "" });
  };

  return (
    <MobileLayout title="Family Access">
      <div className="p-4 space-y-6">
        
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
          <p className="text-sm text-slate-500 leading-relaxed">
            Family members added here can view your health data based on the permissions you set.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
             <h3 className="font-semibold text-slate-900">Authorized Members</h3>
             <Dialog open={open} onOpenChange={setOpen}>
               <DialogTrigger asChild>
                 <Button size="sm" className="bg-slate-900 text-white">
                   <UserPlus className="mr-2 h-4 w-4" /> Add Member
                 </Button>
               </DialogTrigger>
               <DialogContent>
                 <DialogHeader>
                   <DialogTitle>Add Family Member</DialogTitle>
                 </DialogHeader>
                 <div className="space-y-4 py-4">
                   <div className="space-y-2">
                     <Label>Full Name</Label>
                     <Input 
                        value={newMember.name} 
                        onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                        placeholder="e.g. Sarah Doe" 
                      />
                   </div>
                   <div className="space-y-2">
                     <Label>Relation</Label>
                     <Input 
                        value={newMember.relation} 
                        onChange={(e) => setNewMember({...newMember, relation: e.target.value})}
                        placeholder="e.g. Wife, Brother" 
                      />
                   </div>
                 </div>
                 <DialogFooter>
                   <Button onClick={handleAdd} className="w-full">Grant Access</Button>
                 </DialogFooter>
               </DialogContent>
             </Dialog>
          </div>

          {familyMembers.map((member) => (
            <Card key={member.id} className="border-none shadow-sm overflow-hidden">
              <CardContent className="p-0">
                <div className="p-4 flex items-center justify-between border-b border-slate-50">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`} />
                      <AvatarFallback>{member.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-slate-900">{member.name}</h4>
                      <p className="text-xs text-slate-500">{member.relation}</p>
                    </div>
                  </div>
                  <Button size="icon" variant="ghost" className="text-slate-400 hover:text-red-500" onClick={() => removeFamilyMember(member.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="p-4 bg-slate-50/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Shield className="h-3 w-3" /> View Vitals
                    </div>
                    <Switch checked={member.permissions.viewVitals} />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Shield className="h-3 w-3" /> View Reports
                    </div>
                    <Switch checked={member.permissions.viewReports} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </MobileLayout>
  );
}
