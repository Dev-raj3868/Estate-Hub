import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Building2, Home, ListOrdered, Target, TrendingUp, User, Settings, LogOut } from "lucide-react";
import ProfileSettings from "@/components/agent/ProfileSettings";
import ManageListings from "@/components/agent/ManageListings";
import ManageLeads from "@/components/agent/ManageLeads";
import Analytics from "@/components/agent/Analytics";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AgentDashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);
  const [activeView, setActiveView] = useState("overview");

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }
    fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    try {
      const { data } = await (supabase as any)
        .from("profiles")
        .select("*")
        .eq("id", user?.id)
        .maybeSingle();
      setProfile(data);
    } finally {
      setLoading(false);
    }
  };

  const navItems = [
    { id: "overview", title: "Overview", icon: Home },
    { id: "listings", title: "My Listings", icon: ListOrdered },
    { id: "leads", title: "Manage Leads", icon: Target },
    { id: "analytics", title: "Analytics", icon: TrendingUp },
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
      case "profile":
      case "settings":
        return <ProfileSettings />;
      case "listings":
        return <ManageListings />;
      case "leads":
        return <ManageLeads />;
      case "analytics":
        return <Analytics />;
      default:
        return (
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4">Welcome back, {profile?.full_name || "Agent"}!</h3>
                <p className="text-muted-foreground mb-6">
                  Manage your properties, track leads, and monitor your performance.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <Button onClick={() => setActiveView("listings")} className="h-20">
                    <ListOrdered className="mr-2" />
                    Manage Listings
                  </Button>
                  <Button onClick={() => setActiveView("leads")} className="h-20">
                    <Target className="mr-2" />
                    View Leads
                  </Button>
                  <Button onClick={() => setActiveView("analytics")} className="h-20">
                    <TrendingUp className="mr-2" />
                    Analytics
                  </Button>
                  <Button onClick={() => setActiveView("profile")} className="h-20">
                    <User className="mr-2" />
                    Profile Settings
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
                <p className="text-xs text-muted-foreground">Agent Dashboard</p>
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
                <AvatarImage src={profile?.avatar_url} />
                <AvatarFallback>
                  {profile?.full_name?.charAt(0) || "A"}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-medium truncate">{profile?.full_name || "Agent"}</p>
                <p className="text-xs text-muted-foreground">Agent</p>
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
