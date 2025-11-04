import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Home, Code, Trophy, User, Shield, LogOut } from "lucide-react";
import { useLocation } from "wouter";
import LevelBadge from "./LevelBadge";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

const menuItems = [
  { title: "Dashboard", url: "/", icon: Home, adminOnly: false },
  { title: "Problems", url: "/problems", icon: Code, adminOnly: false },
  { title: "Leaderboard", url: "/leaderboard", icon: Trophy, adminOnly: false },
  { title: "Profile", url: "/profile", icon: User, adminOnly: false },
  { title: "Admin", url: "/admin", icon: Shield, adminOnly: true },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { isAdmin } = useAuth();

  const filteredMenuItems = menuItems.filter(
    (item) => !item.adminOnly || isAdmin
  );

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b">
        <h2 className="text-xl font-bold text-sidebar-foreground font-accent">
          CodeQuest
        </h2>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <a href={item.url} data-testid={`link-${item.title.toLowerCase()}`}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t space-y-4">
        <div className="flex justify-center">
          <LevelBadge
            level={5}
            title="Algo Pro"
            currentXP={3520}
            nextLevelXP={5000}
            size="sm"
          />
        </div>
        <Button
          variant="outline"
          className="w-full"
          onClick={handleLogout}
          data-testid="button-logout"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
