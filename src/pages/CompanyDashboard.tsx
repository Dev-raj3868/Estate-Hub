import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Building2, TrendingUp, Users, Eye, Settings, User, LogOut, Home } from "lucide-react";
import ManageAgents from "@/components/company/ManageAgents";
import VerifyListings from "@/components/company/VerifyListings";
import CompanyAnalytics from "@/components/company/CompanyAnalytics";
import ProfileSettings from "@/components/agent/ProfileSettings";
import CompanyOverview from "@/components/company/CompanyOverview";
import PropertyManagement from "@/components/company/PropertyManagement";
import Reports from "@/components/company/Reports";

export default function CompanyDashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState("overview");

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }
    setLoading(false);
  }, [user]);

  const navItems = [
    { id: "overview", title: "Overview", icon: Home },
    { id: "analytics", title: "Analytics", icon: TrendingUp },
    { id: "agents", title: "Agent Management", icon: Users },
    { id: "properties", title: "Property Management", icon: Eye },
    { id: "reports", title: "Reports", icon: Settings },
  ];

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeView) {
      case "agents":
        return <ManageAgents />;
      case "properties":
        return <PropertyManagement />;
      case "analytics":
        return <CompanyAnalytics />;
      case "reports":
        return <Reports />;
      default:
        return <CompanyOverview />;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/30">
        <Sidebar className="border-r">
          <div className="p-4 border-b">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
              <Building2 className="h-6 w-6 text-primary" />
              <div>
                <h2 className="font-semibold text-sm">EstateHub</h2>
                <p className="text-xs text-muted-foreground">Company Dashboard</p>
              </div>
            </div>
          </div>
          
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        onClick={() => setActiveView(item.id)}
                        className={activeView === item.id ? "bg-primary text-primary-foreground" : ""}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <div className="mt-auto p-4 border-t space-y-2">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>CP</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-medium">Company</p>
                <p className="text-xs text-muted-foreground">Admin</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full" onClick={signOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </Sidebar>

        <main className="flex-1 overflow-auto">
          <header className="sticky top-0 z-10 bg-background border-b p-4 flex items-center gap-4">
            <SidebarTrigger />
            <div>
              <h1 className="text-2xl font-bold">
                {navItems.find(item => item.id === activeView)?.title || "Dashboard"}
              </h1>
            </div>
          </header>

          <div className="p-6">
            {renderContent()}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
