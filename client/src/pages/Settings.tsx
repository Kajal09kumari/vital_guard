import { MobileLayout } from "@/components/layout/MobileLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Bell, Volume2, TriangleAlert, Globe, Share2 } from "lucide-react";

export default function Settings() {
  return (
    <MobileLayout title="Settings">
      <div className="p-4 space-y-6">
        
        {/* Notifications */}
        <section className="space-y-3">
          <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider px-1">Preferences</h3>
          <Card className="border-none shadow-sm">
            <CardContent className="p-0 divide-y divide-slate-100">
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="h-5 w-5 text-slate-400" />
                  <Label className="text-base font-normal">Push Notifications</Label>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Volume2 className="h-5 w-5 text-slate-400" />
                  <Label className="text-base font-normal">Sound Effects</Label>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-slate-400" />
                  <Label className="text-base font-normal">Language</Label>
                </div>
                <Select defaultValue="en">
                  <SelectTrigger className="w-[100px] h-8 border-none bg-slate-100">
                    <SelectValue placeholder="Language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Emergency */}
        <section className="space-y-3">
          <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider px-1">Safety</h3>
          <Card className="border-none shadow-sm">
            <CardContent className="p-0 divide-y divide-slate-100">
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-50 rounded-full text-red-500">
                    <TriangleAlert className="h-5 w-5" />
                  </div>
                  <div>
                    <Label className="text-base font-medium text-red-600">Emergency Alerts</Label>
                    <p className="text-xs text-slate-400">Auto-contact family in critical state</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Share2 className="h-5 w-5 text-slate-400" />
                  <Label className="text-base font-normal">Family Sharing Master Switch</Label>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </section>

        <div className="pt-4">
          <Button variant="outline" className="w-full text-slate-500">
            About VitalGuard v1.0.0
          </Button>
        </div>

      </div>
    </MobileLayout>
  );
}
