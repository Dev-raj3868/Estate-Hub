import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, Home, DollarSign, Target, Award } from "lucide-react";

export default function CompanyAnalytics() {
  const [stats, setStats] = useState({
    totalAgents: 0,
    totalProperties: 0,
    activeProperties: 0,
    pendingProperties: 0,
    totalRevenue: 0,
    avgPropertiesPerAgent: 0,
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    // Fetch agents
    const { data: agentRoles } = await (supabase as any)
      .from("user_roles")
      .select("user_id")
      .eq("role", "agent");

    const totalAgents = agentRoles?.length || 0;

    // Fetch all properties
    const { data: properties } = await (supabase as any)
      .from("properties")
      .select("*");

    const totalProperties = properties?.length || 0;
    const activeProperties = properties?.filter((p: any) => p.status === "approved").length || 0;
    const pendingProperties = properties?.filter((p: any) => p.status === "pending").length || 0;

    // Fetch bookings for revenue calculation
    const { data: bookings } = await (supabase as any)
      .from("bookings")
      .select("amount, status");

    const totalRevenue =
      bookings
        ?.filter((b: any) => b.status === "confirmed")
        .reduce((sum: number, b: any) => sum + (b.amount || 0), 0) || 0;

    setStats({
      totalAgents,
      totalProperties,
      activeProperties,
      pendingProperties,
      totalRevenue,
      avgPropertiesPerAgent: totalAgents > 0 ? totalProperties / totalAgents : 0,
    });
  };

  const analyticsCards = [
    {
      title: "Total Agents",
      value: stats.totalAgents,
      icon: Users,
      color: "bg-blue-500",
      description: "Active agents",
    },
    {
      title: "Total Properties",
      value: stats.totalProperties,
      icon: Home,
      color: "bg-purple-500",
      description: "All listings",
    },
    {
      title: "Active Listings",
      value: stats.activeProperties,
      icon: TrendingUp,
      color: "bg-green-500",
      description: "Approved properties",
    },
    {
      title: "Pending Review",
      value: stats.pendingProperties,
      icon: Target,
      color: "bg-yellow-500",
      description: "Awaiting approval",
    },
    {
      title: "Total Revenue",
      value: `₹${(stats.totalRevenue / 100000).toFixed(1)}L`,
      icon: DollarSign,
      color: "bg-emerald-500",
      description: "Commission earned",
    },
    {
      title: "Avg Properties/Agent",
      value: stats.avgPropertiesPerAgent.toFixed(1),
      icon: Award,
      color: "bg-orange-500",
      description: "Performance metric",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-6 h-6" />
        <h2 className="text-2xl font-bold">Company Analytics</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {analyticsCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${card.color} bg-opacity-10`}>
                <card.icon className={`w-5 h-5 ${card.color.replace("bg-", "text-")}`} />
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
          <CardTitle>Company Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Approval Rate</span>
                <span className="text-sm text-muted-foreground">
                  {stats.totalProperties > 0
                    ? `${((stats.activeProperties / stats.totalProperties) * 100).toFixed(1)}%`
                    : "0%"}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{
                    width: `${stats.totalProperties > 0 ? (stats.activeProperties / stats.totalProperties) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Properties Pending Review</span>
                <span className="text-sm text-muted-foreground">
                  {stats.pendingProperties}/{stats.totalProperties}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-yellow-500 h-2 rounded-full transition-all"
                  style={{
                    width: `${stats.totalProperties > 0 ? (stats.pendingProperties / stats.totalProperties) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
