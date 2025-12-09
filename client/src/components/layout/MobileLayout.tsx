import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useApp } from "@/lib/context";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Menu, Bell, FileText, Pill, Users, Settings, LogOut, Activity, LayoutDashboard, Search, ChevronRight } from "lucide-react";
import logo from "@assets/generated_images/vitalguard_logo.png";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";

export function MobileLayout({ children, title }: { children: React.ReactNode; title?: string }) {
  const { user, logout, notifications } = useApp();
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Overview", icon: LayoutDashboard },
    { href: "/vitals", label: "Live Vitals", icon: Activity },
    { href: "/medicines", label: "Medicines", icon: Pill },
    { href: "/reports", label: "Reports", icon: FileText },
    { href: "/family", label: "Family Access", icon: Users },
    { href: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center">
      <div className="w-full max-w-md bg-slate-50 min-h-screen shadow-2xl relative flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-4 sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="shrink-0 -ml-2 text-slate-600 hover:bg-slate-100">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[340px] p-0 border-r-0">
                <div className="h-full flex flex-col bg-white">
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-8">
                      <img src={logo} alt="VitalGuard" className="h-8 w-8" />
                      <span className="font-bold text-xl tracking-tight text-slate-900">
                        VitalGuard
                      </span>
                    </div>
                    
                    <nav className="space-y-1">
                      {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location === item.href || (item.href === "/" && location === "/dashboard");
                        return (
                          <Link key={item.href} href={item.href}>
                            <div
                              onClick={() => setOpen(false)}
                              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 cursor-pointer ${
                                isActive
                                  ? "bg-blue-50 text-blue-600 font-medium"
                                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                              }`}
                            >
                              <Icon className={`h-5 w-5 ${isActive ? "stroke-[2.5px]" : "stroke-2"}`} />
                              {item.label}
                            </div>
                          </Link>
                        );
                      })}
                    </nav>
                  </div>

                  <div className="mt-auto p-4 border-t border-slate-100">
                    <div className="flex items-center gap-3 px-3 py-3 mb-2">
                       <Avatar className="h-10 w-10 border border-slate-200">
                        <AvatarFallback className="bg-blue-100 text-blue-700 font-medium">
                          {user?.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : "JD"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900 truncate">{user?.name || "John Doe"}</p>
                        <p className="text-xs text-slate-500 truncate">Patient ID: 8X92</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setOpen(false);
                      }}
                      className="flex items-center gap-3 px-3 py-2.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg w-full transition-colors text-sm font-medium"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
            
            {!title && (
              <div className="hidden sm:flex items-center gap-2">
                 <img src={logo} alt="Logo" className="h-6 w-6" />
                 <span className="font-bold text-lg text-slate-800">VitalGuard</span>
              </div>
            )}
            {title && <h1 className="font-bold text-lg text-slate-800">{title}</h1>}
          </div>

          <div className="flex items-center gap-2">
             <div className="relative hidden sm:block w-48">
               <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
               <Input className="h-9 pl-9 bg-slate-100 border-none rounded-full text-sm" placeholder="Search..." />
             </div>

             <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative text-slate-600 hover:bg-slate-100 rounded-full">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-red-500 rounded-full border border-white" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-0" align="end">
                <div className="p-4 border-b border-slate-100">
                  <h4 className="font-semibold text-slate-900">Notifications</h4>
                </div>
                <ScrollArea className="h-[300px]">
                  {notifications.length > 0 ? (
                    <div className="divide-y divide-slate-100">
                      {notifications.map((note, i) => (
                        <div key={i} className="p-4 hover:bg-slate-50 transition-colors">
                          <div className="flex gap-3">
                            <div className="mt-1 h-2 w-2 rounded-full bg-blue-500 shrink-0" />
                            <p className="text-sm text-slate-600">{note}</p>
                          </div>
                          <p className="text-[10px] text-slate-400 mt-2 pl-5">
                            {i === 0 ? "2 mins ago" : i === 1 ? "2 hours ago" : "Yesterday"}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-slate-500">
                      <Bell className="h-8 w-8 mx-auto mb-3 text-slate-300" />
                      <p>No new notifications</p>
                    </div>
                  )}
                </ScrollArea>
              </PopoverContent>
            </Popover>

            <Link href="/settings">
              <Avatar className="h-8 w-8 cursor-pointer border border-slate-200">
                 <AvatarFallback className="bg-purple-100 text-purple-700 text-xs font-bold">
                    {user?.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : "JD"}
                 </AvatarFallback>
              </Avatar>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto pb-20 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
