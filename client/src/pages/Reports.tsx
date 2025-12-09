import { useState } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FileText, Upload, Download, Eye, Plus, Loader2, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Reports() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      toast({
        title: "Report Generated",
        description: "Your monthly health summary is ready.",
      });
    }, 2000);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIsUploading(true);
      setTimeout(() => {
        setIsUploading(false);
        toast({
          title: "Lab Report Analyzed",
          description: "AI has processed your results. Everything looks normal.",
        });
      }, 2500);
    }
  };

  const reports = [
    { id: 1, title: "Monthly Summary - Nov", date: "Dec 01, 2024", type: "Generated" },
    { id: 2, title: "Lab Results - Blood Work", date: "Nov 15, 2024", type: "Uploaded" },
    { id: 3, title: "Cardiology Consult", date: "Oct 22, 2024", type: "Uploaded" },
  ];

  return (
    <MobileLayout title="Health Reports">
      <div className="p-4 space-y-6">
        
        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button 
            className="h-auto py-4 flex flex-col gap-2 bg-slate-900 hover:bg-slate-800"
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? <Loader2 className="h-6 w-6 animate-spin" /> : <Plus className="h-6 w-6" />}
            <span>New Report</span>
          </Button>
          
          <div className="relative">
            <Input 
              type="file" 
              className="absolute inset-0 opacity-0 cursor-pointer z-10 h-full" 
              onChange={handleUpload}
              accept=".pdf,.jpg,.png"
            />
            <Button 
              variant="outline" 
              className="w-full h-full py-4 flex flex-col gap-2 border-dashed border-2"
              disabled={isUploading}
            >
              {isUploading ? <Loader2 className="h-6 w-6 animate-spin text-blue-600" /> : <Upload className="h-6 w-6 text-blue-600" />}
              <span>Upload Lab PDF</span>
            </Button>
          </div>
        </div>

        {/* Report List */}
        <div className="space-y-3">
          <h3 className="font-semibold text-slate-900 px-1">Recent Documents</h3>
          {reports.map((report) => (
            <Card key={report.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${report.type === 'Generated' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{report.title}</p>
                    <p className="text-xs text-slate-500">{report.date} • {report.type}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                   <Dialog>
                    <DialogTrigger asChild>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-slate-900">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-sm sm:max-w-md h-[80vh]">
                      <DialogHeader>
                        <DialogTitle>{report.title}</DialogTitle>
                      </DialogHeader>
                      <div className="flex-1 bg-slate-100 rounded-lg flex items-center justify-center border-2 border-dashed">
                        <div className="text-center p-6">
                           <FileText className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                           <p className="text-slate-500">PDF Viewer Mockup</p>
                           <p className="text-xs text-slate-400 mt-2">In a real app, the PDF would render here.</p>
                        </div>
                      </div>
                      <Button className="w-full" onClick={() => toast({ title: "Downloading..." })}>
                        <Download className="mr-2 h-4 w-4" /> Download PDF
                      </Button>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </MobileLayout>
  );
}
