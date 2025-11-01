import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserPlus, Plus, FileText, Settings, DollarSign, Home, Target, Award, TrendingUp, Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function CompanyOverview() {
  const metrics = [
    { label: "Total Revenue", value: "₹250 Cr", change: "+15.8% this month", icon: DollarSign, color: "bg-orange-500" },
    { label: "Active Properties", value: "3", subtitle: "Across all agents", icon: Home, color: "bg-orange-500" },
    { label: "Conversion Rate", value: "22.8%", subtitle: "Industry leading", icon: Target, color: "bg-orange-500" },
    { label: "Client Satisfaction", value: "94.5%", subtitle: "Excellent rating", icon: Award, color: "bg-orange-500" },
  ];

  const topAgents = [
    { name: "Priya Sharma", specialization: "Luxury Properties", revenue: "₹45.2 Cr", rating: 4.8, rank: 1 },
    { name: "Rajesh Kumar", specialization: "Commercial Properties", revenue: "₹38.7 Cr", rating: 4.6, rank: 2 },
    { name: "Sneha Patel", specialization: "Residential Properties", revenue: "₹32.1 Cr", rating: 4.7, rank: 3 },
    { name: "Arjun Singh", specialization: "Investment Properties", revenue: "₹29.8 Cr", rating: 4.5, rank: 4 },
  ];

  const recentProperties = [
    { title: "Luxury Villa in Gurgaon", agent: "Priya Sharma", price: "₹8.5 Cr", status: "Active" },
    { title: "Modern Apartment in Mumbai", agent: "Rajesh Kumar", price: "₹4.2 Cr", status: "Active" },
    { title: "Premium Villa in Bangalore", agent: "Sneha Patel", price: "₹6.5 Cr", status: "Active" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <Button className="h-24 flex flex-col gap-2">
          <UserPlus className="h-5 w-5" />
          <span>Add New Agent</span>
        </Button>
        <Button variant="secondary" className="h-24 flex flex-col gap-2">
          <Plus className="h-5 w-5" />
          <span>Add Property</span>
        </Button>
        <Button variant="secondary" className="h-24 flex flex-col gap-2">
          <FileText className="h-5 w-5" />
          <span>Generate Report</span>
        </Button>
        <Button variant="secondary" className="h-24 flex flex-col gap-2">
          <Settings className="h-5 w-5" />
          <span>Company Settings</span>
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`${metric.color} p-3 rounded-lg`}>
                  <metric.icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="text-3xl font-bold">{metric.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {metric.change || metric.subtitle}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            Top Performing Agents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topAgents.map((agent) => (
              <div key={agent.rank} className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-500/10 text-orange-600 font-bold">
                  {agent.rank}
                </div>
                <Avatar>
                  <AvatarFallback>{agent.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h4 className="font-semibold">{agent.name}</h4>
                  <p className="text-sm text-muted-foreground">{agent.specialization}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">{agent.revenue}</p>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                    <span>{agent.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Home className="h-5 w-5" />
            Recent Properties
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentProperties.map((property, index) => (
              <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                <div className="h-16 w-16 bg-muted rounded-lg" />
                <div className="flex-1">
                  <h4 className="font-semibold">{property.title}</h4>
                  <p className="text-sm text-muted-foreground">by {property.agent}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-primary">{property.price}</p>
                  <span className="inline-block px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                    {property.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
