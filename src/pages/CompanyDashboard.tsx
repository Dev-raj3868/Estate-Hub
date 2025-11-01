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
    { id: "agents", title: "Manage Agents", icon: Users },
    { id: "verify", title: "Verify Listings", icon: Eye },
    { id: "profile", title: "Profile", icon: User },
    { id: "settings", title: "Settings", icon: Settings },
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
      case "verify":
        return <VerifyListings />;
      case "analytics":
        return <CompanyAnalytics />;
      case "profile":
      case "settings":
        return <ProfileSettings />;
      default:
        return (
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4">Company Dashboard</h3>
                <p className="text-muted-foreground mb-6">
                  Manage your real estate company, agents, and property listings.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <Button onClick={() => setActiveView("agents")} className="h-20">
                    <Users className="mr-2" />
                    Manage Agents
                  </Button>
                  <Button onClick={() => setActiveView("verify")} className="h-20">
                    <Eye className="mr-2" />
                    Verify Listings
                  </Button>
                  <Button onClick={() => setActiveView("analytics")} className="h-20">
                    <TrendingUp className="mr-2" />
                    View Analytics
                  </Button>
                  <Button onClick={() => setActiveView("settings")} className="h-20">
                    <Settings className="mr-2" />
                    Company Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );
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
