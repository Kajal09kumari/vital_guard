import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useApp } from "@/lib/context";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Bell, Home, FileText, Pill, Users, Settings, LogOut, Activity } from "lucide-react";
import logo from "@assets/generated_images/vitalguard_logo.png";

export function MobileLayout({ children, title }: { children: React.ReactNode; title?: string }) {
  const { user, logout } = useApp();
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Live Vitals", icon: Activity },
    { href: "/reports", label: "Reports", icon: FileText },
    { href: "/medicines", label: "Medicines", icon: Pill },
    { href: "/family", label: "Family Access", icon: Users },
    { href: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b flex items-center justify-between px-4 sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Menu className="h-6 w-6 text-slate-700" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[340px] p-0">
                <div className="h-full flex flex-col">
                  <div className="p-6 border-b bg-linear-to-br from-red-50 to-orange-50">
                    <div className="flex items-center gap-3 mb-4">
                      <img src={logo} alt="VitalGuard" className="h-10 w-10 rounded-xl shadow-sm" />
                      <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-linear-to-r from-red-600 to-orange-600">
                        VitalGuard
                      </span>
                    </div>
                    <div className="px-1">
                      <p className="font-medium text-slate-900">{user?.name}</p>
                      <p className="text-sm text-slate-500">{user?.email}</p>
                    </div>
                  </div>
                  
                  <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = location === item.href;
                      return (
                        <Link key={item.href} href={item.href}>
                          <div
                            onClick={() => setOpen(false)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer ${
                              isActive
                                ? "bg-red-50 text-red-600 font-medium shadow-xs"
                                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                            }`}
                          >
                            <Icon className={`h-5 w-5 ${isActive ? "stroke-[2.5px]" : "stroke-2"}`} />
                            {item.label}
                          </div>
                        </Link>
                      );
                    })}
                  </nav>

                  <div className="p-4 border-t">
                    <button
                      onClick={() => {
                        logout();
                        setOpen(false);
                      }}
                      className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl w-full transition-colors"
                    >
                      <LogOut className="h-5 w-5" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
            
            {!title && (
              <div className="flex items-center gap-2">
                 <img src={logo} alt="Logo" className="h-8 w-8" />
                 <span className="font-bold text-lg text-slate-800">VitalGuard</span>
              </div>
            )}
            {title && <h1 className="font-bold text-lg text-slate-800">{title}</h1>}
          </div>

          <Button variant="ghost" size="icon" className="relative text-slate-600">
            <Bell className="h-6 w-6" />
            <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border border-white" />
          </Button>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto pb-20">
          {children}
        </main>
      </div>
    </div>
  );
}
