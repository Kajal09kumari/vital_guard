import { Switch, Route, useLocation } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { AppProvider, useApp } from "@/lib/context";

import AuthPage from "@/pages/Auth";
import Dashboard from "@/pages/Dashboard";
import LiveVitals from "@/pages/LiveVitals";
import Reports from "@/pages/Reports";
import Medicines from "@/pages/Medicines";
import Family from "@/pages/Family";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/not-found";

function ProtectedRoute({ component: Component, ...rest }: any) {
  const { isAuthenticated, isLoading } = useApp();
  const [, setLocation] = useLocation();

  if (isLoading) return <div className="min-h-screen flex items-center justify-center bg-slate-50">Loading VitalGuard...</div>;

  if (!isAuthenticated) {
    // Return null to avoid flash, use effect or direct redirect could be better but this works for wouter
    setTimeout(() => setLocation("/auth"), 0);
    return null;
  }

  return <Component {...rest} />;
}

function Router() {
  const { isAuthenticated } = useApp();

  return (
    <Switch>
      <Route path="/auth">
        {isAuthenticated ? <Dashboard /> : <AuthPage />}
      </Route>
      
      <Route path="/">
        <ProtectedRoute component={Dashboard} />
      </Route>
      <Route path="/vitals">
        <ProtectedRoute component={LiveVitals} />
      </Route>
      <Route path="/reports">
        <ProtectedRoute component={Reports} />
      </Route>
      <Route path="/medicines">
        <ProtectedRoute component={Medicines} />
      </Route>
      <Route path="/family">
        <ProtectedRoute component={Family} />
      </Route>
      <Route path="/settings">
        <ProtectedRoute component={Settings} />
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <Router />
        <Toaster />
      </AppProvider>
    </QueryClientProvider>
  );
}

export default App;
