import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import ThemeToggle from "@/components/ThemeToggle";
import Dashboard from "@/pages/Dashboard";
import Problems from "@/pages/Problems";
import ProblemDetail from "@/pages/ProblemDetail";
import Leaderboard from "@/pages/Leaderboard";
import Profile from "@/pages/Profile";
import Admin from "@/pages/Admin";
import StudentLogin from "@/pages/StudentLogin";
import AdminLogin from "@/pages/AdminLogin";
import ProtectedRoute from "@/components/ProtectedRoute";
import NotFound from "@/pages/not-found";
import { useAuth } from "@/hooks/useAuth";

function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1">
          <header className="flex items-center justify-between p-4 border-b">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {/* Public routes */}
      <Route path="/login" component={StudentLogin} />
      <Route path="/admin/login" component={AdminLogin} />

      {/* Protected routes */}
      {!isLoading && isAuthenticated ? (
        <>
          <Route path="/">
            <ProtectedRoute>
              <AuthenticatedLayout>
                <Dashboard />
              </AuthenticatedLayout>
            </ProtectedRoute>
          </Route>
          <Route path="/problems">
            <ProtectedRoute>
              <AuthenticatedLayout>
                <Problems />
              </AuthenticatedLayout>
            </ProtectedRoute>
          </Route>
          <Route path="/problem/:id">
            <ProtectedRoute>
              <AuthenticatedLayout>
                <ProblemDetail />
              </AuthenticatedLayout>
            </ProtectedRoute>
          </Route>
          <Route path="/leaderboard">
            <ProtectedRoute>
              <AuthenticatedLayout>
                <Leaderboard />
              </AuthenticatedLayout>
            </ProtectedRoute>
          </Route>
          <Route path="/profile">
            <ProtectedRoute>
              <AuthenticatedLayout>
                <Profile />
              </AuthenticatedLayout>
            </ProtectedRoute>
          </Route>
          <Route path="/admin">
            <ProtectedRoute requireAdmin={true}>
              <AuthenticatedLayout>
                <Admin />
              </AuthenticatedLayout>
            </ProtectedRoute>
          </Route>
          <Route component={NotFound} />
        </>
      ) : (
        <Route>
          {isLoading ? (
            <div className="flex items-center justify-center min-h-screen">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            <StudentLogin />
          )}
        </Route>
      )}
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
