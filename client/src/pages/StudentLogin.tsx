import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Code } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";

export default function StudentLogin() {
  const { isAuthenticated, isLoading, isStudent } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && isAuthenticated && isStudent) {
      setLocation("/");
    }
  }, [isAuthenticated, isLoading, isStudent, setLocation]);

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-background">
      <Card className="w-full max-w-md p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Code className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2 font-accent">
          Welcome to CodeQuest
        </h1>
        <p className="text-muted-foreground mb-8">
          Level up your coding skills through gamified challenges
        </p>
        <Button
          className="w-full font-semibold"
          size="lg"
          onClick={handleLogin}
          data-testid="button-student-login"
        >
          Student Login with Replit
        </Button>
        <p className="text-xs text-muted-foreground mt-6">
          Are you an admin?{" "}
          <a href="/admin/login" className="text-primary hover:underline">
            Login here
          </a>
        </p>
      </Card>
    </div>
  );
}
