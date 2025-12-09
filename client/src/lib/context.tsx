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
  type: "heart_rate" | "blood_pressure" | "glucose";
  value: string | number;
  unit: string;
  timestamp: Date;
  status: "normal" | "warning" | "critical";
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
  login: (email: string) => Promise<void>;
  logout: () => void;
  toggleWatchConnection: () => void;
  addMedicine: (med: Omit<Medicine, "id">) => void;
  removeMedicine: (id: string) => void;
  addFamilyMember: (member: Omit<FamilyMember, "id">) => void;
  removeFamilyMember: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // Simulate initial load
  const [isWatchConnected, setIsWatchConnected] = useState(false);
  const [medicines, setMedicines] = useState<Medicine[]>([
    { id: "1", name: "Metformin", dosage: "500mg", frequency: "Daily", time: "08:00" },
    { id: "2", name: "Lisinopril", dosage: "10mg", frequency: "Daily", time: "20:00" },
  ]);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([
    { id: "1", name: "Sarah (Wife)", relation: "Wife", permissions: { viewVitals: true, viewReports: true, viewMedicines: true } }
  ]);
  const [vitals, setVitals] = useState<Vital[]>([
    { type: "heart_rate", value: 72, unit: "BPM", timestamp: new Date(), status: "normal" },
    { type: "blood_pressure", value: "120/80", unit: "mmHg", timestamp: new Date(), status: "normal" },
    { type: "glucose", value: 95, unit: "mg/dL", timestamp: new Date(), status: "normal" },
  ]);
  const { toast } = useToast();

  // Simulate loading user from "Cyber Database"
  useEffect(() => {
    const timer = setTimeout(() => {
      const storedUser = localStorage.getItem("vitalguard_user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      }
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Simulate Watch Data Stream
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isWatchConnected) {
      interval = setInterval(() => {
        setVitals(prev => prev.map(v => {
          if (v.type === "heart_rate") {
            const val = 60 + Math.floor(Math.random() * 40);
            return { ...v, value: val, status: val > 90 ? "warning" : "normal", timestamp: new Date() };
          }
          if (v.type === "glucose") {
            const val = 80 + Math.floor(Math.random() * 40);
            return { ...v, value: val, status: val > 115 ? "warning" : "normal", timestamp: new Date() };
          }
          // BP stays relatively stable for demo
          return v;
        }));
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isWatchConnected]);

  const login = async (email: string) => {
    setIsLoading(true);
    // Mock API call to Cyber Database
    await new Promise(resolve => setTimeout(resolve, 1500));
    const newUser: User = { id: "123", name: "John Doe", email, role: "user" };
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
      title: !isWatchConnected ? "Smartwatch Connected" : "Smartwatch Disconnected",
      description: !isWatchConnected ? "Receiving live vitals from patch sensor" : "Stream paused",
    });
  };

  const addMedicine = (med: Omit<Medicine, "id">) => {
    const newMed = { ...med, id: Math.random().toString() };
    setMedicines([...medicines, newMed]);
    toast({ title: "Medicine Added", description: `${med.name} added to schedule` });
  };

  const removeMedicine = (id: string) => {
    setMedicines(medicines.filter(m => m.id !== id));
    toast({ title: "Medicine Removed" });
  };

  const addFamilyMember = (member: Omit<FamilyMember, "id">) => {
    setFamilyMembers([...familyMembers, { ...member, id: Math.random().toString() }]);
    toast({ title: "Family Member Added", description: `${member.name} can now view your status` });
  };

  const removeFamilyMember = (id: string) => {
    setFamilyMembers(familyMembers.filter(m => m.id !== id));
    toast({ title: "Family Member Removed" });
  };

  return (
    <AppContext.Provider value={{
      user, isAuthenticated, isLoading, vitals, medicines, familyMembers, isWatchConnected,
      login, logout, toggleWatchConnection, addMedicine, removeMedicine, addFamilyMember, removeFamilyMember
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
