import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Home, Calendar, DollarSign, Target, Eye } from "lucide-react";

export default function Analytics() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalProperties: 0,
    activeListings: 0,
    pendingVisits: 0,
    totalRevenue: 0,
    viewsThisMonth: 0,
    conversionRate: 0,
  });

  useEffect(() => {
    fetchAnalytics();
  }, [user]);

  const fetchAnalytics = async () => {
    if (!user) return;

    // Fetch properties
    const { data: properties } = await (supabase as any)
      .from("properties")
      .select("*")
      .eq("agent_id", user.id);

    // Fetch bookings
    const propertyIds = properties?.map((p: any) => p.id) || [];
    const { data: bookings } = await (supabase as any)
      .from("bookings")
      .select("*")
      .in("property_id", propertyIds);

    const activeCount = properties?.filter((p: any) => p.status === "approved").length || 0;
    const pendingVisits = bookings?.filter((b: any) => b.status === "pending").length || 0;
    const totalRevenue = bookings
      ?.filter((b: any) => b.status === "confirmed")
      .reduce((sum: number, b: any) => sum + (b.amount || 0), 0) || 0;

    setStats({
      totalProperties: properties?.length || 0,
      activeListings: activeCount,
      pendingVisits,
      totalRevenue,
      viewsThisMonth: Math.floor(Math.random() * 500) + 200, // Mock data
      conversionRate: activeCount > 0 ? ((bookings?.length || 0) / activeCount) * 100 : 0,
    });
  };

  const analyticsCards = [
    {
      title: "Total Properties",
      value: stats.totalProperties,
      icon: Home,
      color: "bg-blue-500",
      description: "All properties",
    },
    {
      title: "Active Listings",
      value: stats.activeListings,
      icon: TrendingUp,
      color: "bg-green-500",
      description: "Currently active",
    },
    {
      title: "Pending Visits",
      value: stats.pendingVisits,
      icon: Calendar,
      color: "bg-yellow-500",
      description: "Awaiting confirmation",
    },
    {
      title: "Total Revenue",
      value: `₹${(stats.totalRevenue / 100000).toFixed(1)}L`,
      icon: DollarSign,
      color: "bg-emerald-500",
      description: "Commission earned",
    },
    {
      title: "Views This Month",
      value: stats.viewsThisMonth,
      icon: Eye,
      color: "bg-purple-500",
      description: "Property views",
    },
    {
      title: "Conversion Rate",
      value: `${stats.conversionRate.toFixed(1)}%`,
      icon: Target,
      color: "bg-orange-500",
      description: "Leads to bookings",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-6 h-6" />
        <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {analyticsCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${card.color} bg-opacity-10`}>
                <card.icon className={`w-5 h-5 ${card.color.replace('bg-', 'text-')}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-1">{card.value}</div>
              <p className="text-xs text-muted-foreground">{card.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Performance Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Active vs Total Properties</span>
                <span className="text-sm text-muted-foreground">
                  {stats.activeListings}/{stats.totalProperties}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{
                    width: `${stats.totalProperties > 0 ? (stats.activeListings / stats.totalProperties) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Conversion Rate</span>
                <span className="text-sm text-muted-foreground">
                  {stats.conversionRate.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{ width: `${Math.min(stats.conversionRate, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
