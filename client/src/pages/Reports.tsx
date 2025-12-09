import { useState } from "react";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FileText, Upload, Download, Eye, Plus, Loader2, FileCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";

export default function Reports() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateProgress, setGenerateProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = () => {
    setIsGenerating(true);
    setGenerateProgress(0);
    
    // Simulate progress
    const interval = setInterval(() => {
      setGenerateProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          toast({
            title: "Report Generated",
            description: "Your monthly health summary is ready for download.",
          });
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };
  
  const handleDownload = (title: string) => {
    // Create a dummy file and trigger download
    const element = document.createElement("a");
    const file = new Blob([`VitalGuard Report: ${title}\n\nPatient: John Doe\nStatus: Healthy\n\nThis is a mock PDF content.`], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(element); // Required for this to work in FireFox
    element.click();
    document.body.removeChild(element);
    
    toast({
      title: "Downloading...",
      description: "File saved to your device.",
    });
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIsUploading(true);
      setTimeout(() => {
        setIsUploading(false);
        toast({
          title: "Lab Report Analyzed",
          description: "AI has processed your results. Everything looks normal.",
          className: "bg-green-50 border-green-200 text-green-800"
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
      <div className="space-y-6">
        
        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button 
            className="h-auto py-6 flex flex-col gap-2 bg-slate-900 hover:bg-slate-800 relative overflow-hidden"
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <div className="w-full px-4 flex flex-col items-center gap-2">
                 <Loader2 className="h-6 w-6 animate-spin" />
                 <span className="text-xs">Generating... {generateProgress}%</span>
                 <Progress value={generateProgress} className="h-1 w-full bg-slate-700" />
              </div>
            ) : (
              <>
                <Plus className="h-6 w-6" />
                <span>New Report</span>
              </>
            )}
          </Button>
          
          <div className="relative group">
            <Input 
              type="file" 
              className="absolute inset-0 opacity-0 cursor-pointer z-10 h-full w-full" 
              onChange={handleUpload}
              accept=".pdf,.jpg,.png"
            />
            <Button 
              variant="outline" 
              className="w-full h-full py-6 flex flex-col gap-2 border-dashed border-2 group-hover:border-blue-400 group-hover:bg-blue-50 transition-all"
              disabled={isUploading}
            >
              {isUploading ? <Loader2 className="h-6 w-6 animate-spin text-blue-600" /> : <Upload className="h-6 w-6 text-blue-600" />}
              <span>Upload Lab PDF</span>
            </Button>
          </div>
        </div>

        {/* Report List */}
        <div className="space-y-3">
          <h3 className="font-semibold text-slate-900 px-1 flex items-center gap-2">
            <FileCheck className="h-4 w-4 text-slate-500" />
            Recent Documents
          </h3>
          {reports.map((report) => (
            <Card key={report.id} className="border-none shadow-sm hover:shadow-md transition-shadow group">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${report.type === 'Generated' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">{report.title}</p>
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
                    <DialogContent className="max-w-sm sm:max-w-md h-[80vh] flex flex-col">
                      <DialogHeader>
                        <DialogTitle>{report.title}</DialogTitle>
                      </DialogHeader>
                      <div className="flex-1 bg-slate-100 rounded-xl flex items-center justify-center border-2 border-dashed m-4">
                        <div className="text-center p-6">
                           <FileText className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                           <p className="text-slate-500 font-medium">PDF Preview</p>
                           <p className="text-xs text-slate-400 mt-2">1.4 MB • Generated on {report.date}</p>
                        </div>
                      </div>
                      <div className="p-4 pt-0">
                        <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => handleDownload(report.title)}>
                          <Download className="mr-2 h-4 w-4" /> Download PDF
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  
                  <Button 
                    size="icon" 
                    variant="ghost" 
                    className="h-8 w-8 text-slate-400 hover:text-blue-600"
                    onClick={() => handleDownload(report.title)}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </MobileLayout>
  );
}
