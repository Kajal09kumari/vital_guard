import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useToast } from "@/hooks/use-toast";

// Mock Types
export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "family";
}

export interface Vital {
  type: "heart_rate" | "blood_pressure" | "glucose" | "oxygen" | "sleep";
  value: string | number;
  unit: string;
  timestamp: Date;
  status: "normal" | "warning" | "critical";
  label?: string; // e.g. "Pre-meal", "Post-meal"
  trend?: string; // e.g. "+2% vs last week"
}

export interface Medicine {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  time: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  permissions: {
    viewVitals: boolean;
    viewReports: boolean;
    viewMedicines: boolean;
  };
}

interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  vitals: Vital[];
  medicines: Medicine[];
  familyMembers: FamilyMember[];
  isWatchConnected: boolean;
  isStreamPaused: boolean; // New state
  login: (email: string, name?: string) => Promise<void>;
  logout: () => void;
  toggleWatchConnection: () => void;
  toggleStreamPause: () => void; // New action
  addMedicine: (med: Omit<Medicine, "id">) => void;
  removeMedicine: (id: string) => void;
  addFamilyMember: (member: Omit<FamilyMember, "id">) => void;
  removeFamilyMember: (id: string) => void;
  notifications: string[];
  addNotification: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isWatchConnected, setIsWatchConnected] = useState(true);
  const [isStreamPaused, setIsStreamPaused] = useState(false); // Initialize pause state
  const [notifications, setNotifications] = useState<string[]>([
    "Time to take Metformin (500mg) - 08:00 AM",
    "Weekly health report is ready",
    "High stress detected yesterday evening"
  ]);

  /* 
  const [medicines, setMedicines] = useState<Medicine[]>([
    { id: "1", name: "Metformin", dosage: "500mg", frequency: "Daily", time: "08:00" },
    { id: "2", name: "Lisinopril", dosage: "10mg", frequency: "Daily", time: "20:00" },
  ]);
  */
  const [medicines, setMedicines] = useState<Medicine[]>([]);

  // Fetch medicines on load
  useEffect(() => {
    fetch("/api/medicines")
      .then(res => res.json())
      .then(data => setMedicines(data))
      .catch(err => console.error("Failed to fetch medicines", err));
  }, []);

  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([
    { id: "1", name: "Sarah (Wife)", relation: "Wife", permissions: { viewVitals: true, viewReports: true, viewMedicines: true } }
  ]);

  const [vitals, setVitals] = useState<Vital[]>([
    { type: "heart_rate", value: 73, unit: "BPM", timestamp: new Date(), status: "normal", trend: "- 0% vs last week" },
    { type: "blood_pressure", value: "116/79", unit: "mmHg", timestamp: new Date(), status: "normal", trend: "↓ 2% vs last week" },
    { type: "glucose", value: 105, unit: "mg/dL", timestamp: new Date(), status: "normal", label: "Sweat Patch" },
    { type: "oxygen", value: 98, unit: "%", timestamp: new Date(), status: "normal", trend: "- 0% vs last week" },
    { type: "sleep", value: 6.5, unit: "HRS", timestamp: new Date(), status: "warning", trend: "↓ 1.5h vs last week" },
  ]);

  const { toast } = useToast();

  // Simulate loading user
  useEffect(() => {
    const timer = setTimeout(() => {
      const storedUser = localStorage.getItem("vitalguard_user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      } else {
        // Auto-login for demo purposes if no user
        const demoUser = { id: "123", name: "John Doe", email: "john@vitalguard.com", role: "user" as const };
        setUser(demoUser);
        setIsAuthenticated(true);
      }
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Simulate Watch Data Stream
  useEffect(() => {
    let interval: NodeJS.Timeout;
    // Check both connection and paused state
    if (isWatchConnected && !isStreamPaused) {
      interval = setInterval(() => {
        setVitals(prev => prev.map(v => {
          if (v.type === "heart_rate") {
            const val = 70 + Math.floor(Math.random() * 10);
            return { ...v, value: val, status: val > 100 ? "warning" : "normal" };
          }
          if (v.type === "glucose") {
            // Slight fluctuations
            const val = 100 + Math.floor(Math.random() * 10);
            return { ...v, value: val, status: val > 140 ? "warning" : "normal" };
          }
          return v;
        }));
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isWatchConnected, isStreamPaused]); // Add isStreamPaused dependency

  const login = async (email: string, name?: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newUser: User = { id: "123", name: name || "John Doe", email, role: "user" };
    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem("vitalguard_user", JSON.stringify(newUser));
    setIsLoading(false);
    toast({ title: "Welcome back", description: "Synced with Cyber Database" });
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("vitalguard_user");
    toast({ title: "Logged out", description: "See you soon!" });
  };

  const toggleWatchConnection = () => {
    setIsWatchConnected(!isWatchConnected);
    toast({
      title: !isWatchConnected ? "Patch Connected" : "Patch Disconnected",
      description: !isWatchConnected ? "Receiving live vitals" : "Stream paused",
    });
  };

  const toggleStreamPause = () => {
    setIsStreamPaused(!isStreamPaused);
    toast({
      title: !isStreamPaused ? "Monitoring Paused" : "Monitoring Resumed",
      description: !isStreamPaused ? "Real-time data stream paused" : "Receiving live updates",
    });
  };

  const addMedicine = async (med: Omit<Medicine, "id">) => {
    try {
      const res = await fetch("/api/medicines", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(med)
      });
      if (res.ok) {
        const newMed = await res.json();
        setMedicines([...medicines, newMed]);
        toast({ title: "Medicine Added", description: `${med.name} added to schedule` });
      }
    } catch (e) {
      toast({ title: "Error", description: "Failed to add medicine", variant: "destructive" });
    }
  };

  const removeMedicine = async (id: string) => {
    try {
      await fetch(`/api/medicines/${id}`, { method: "DELETE" });
      setMedicines(medicines.filter(m => m.id !== id));
      toast({ title: "Medicine Removed" });
    } catch (e) {
      toast({ title: "Error", description: "Failed to remove medicine", variant: "destructive" });
    }
  };

  const addFamilyMember = (member: Omit<FamilyMember, "id">) => {
    setFamilyMembers([...familyMembers, { ...member, id: Math.random().toString() }]);
    toast({ title: "Family Member Added", description: `${member.name} can now view your status` });
  };

  const removeFamilyMember = (id: string) => {
    setFamilyMembers(familyMembers.filter(m => m.id !== id));
    toast({ title: "Family Member Removed" });
  };

  const addNotification = (msg: string) => {
    setNotifications(prev => [msg, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      user, isAuthenticated, isLoading, vitals, medicines, familyMembers, isWatchConnected, notifications, isStreamPaused,
      login, logout, toggleWatchConnection, toggleStreamPause, addMedicine, removeMedicine, addFamilyMember, removeFamilyMember, addNotification
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
