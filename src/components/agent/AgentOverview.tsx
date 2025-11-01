import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Home, MessageSquare, Calendar, TrendingUp, Target, Clock, Award } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function AgentOverview() {
  const monthlyData = [
    { month: "Sep", listings: 3, sales: 2, views: "2,100", revenue: "₹45L" },
    { month: "Oct", listings: 5, sales: 3, views: "2,850", revenue: "₹68L" },
    { month: "Nov", listings: 2, sales: 1, views: "1,800", revenue: "₹25L" },
    { month: "Dec", listings: 4, sales: 4, views: "3,200", revenue: "₹89L" },
    { month: "Jan", listings: 6, sales: 2, views: "2,950", revenue: "₹52L" },
  ];

  const quickStats = [
    { label: "Hot Leads", value: "1", subtitle: "Active enquiries", sublabel: "of 3", icon: MessageSquare, color: "bg-orange-500" },
    { label: "Pending Visits", value: "1", subtitle: "Awaiting confirmation", sublabel: "1 confirmed", icon: Calendar, color: "bg-orange-500" },
    { label: "Avg. Days to Sell", value: "42", subtitle: "Market performance", sublabel: "days", icon: Clock, color: "bg-orange-500" },
    { label: "Success Rate", value: "28.5%", subtitle: "Conversion efficiency", sublabel: "above average", icon: Award, color: "bg-orange-500" },
  ];

  const recentActivity = [
    { type: "sale", text: "Sold Premium Apartment in Bandra", time: "2 hours ago", amount: "₹4.2 Cr" },
    { type: "enquiry", text: "New enquiry from Rajesh Kumar", time: "4 hours ago" },
    { type: "visit", text: "Visit confirmed for Modern Penthouse", time: "6 hours ago" },
    { type: "listing", text: "Added new property listing", time: "1 day ago" },
    { type: "lead", text: "Hot lead generated from website", time: "2 days ago" },
  ];

  const topProperties = [
    { title: "Luxury Villa in Gurgaon", location: "Golf Course Road, Gurgaon", price: "₹8.5 Cr", status: "Active", views: 245 },
    { title: "Premium Apartment in Bandra", location: "Bandra West, Mumbai", price: "₹4.2 Cr", status: "Sold", views: 189 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <Button className="h-24 flex flex-col gap-2">
          <Plus className="h-5 w-5" />
          <span>Add Property</span>
        </Button>
        <Button variant="secondary" className="h-24 flex flex-col gap-2">
          <Home className="h-5 w-5" />
          <span>My Listings</span>
        </Button>
        <Button variant="secondary" className="h-24 flex flex-col gap-2">
          <MessageSquare className="h-5 w-5" />
          <span>Enquiries</span>
        </Button>
        <Button variant="secondary" className="h-24 flex flex-col gap-2">
          <Calendar className="h-5 w-5" />
          <span>Visits</span>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Monthly Performance
          </CardTitle>
          <p className="text-sm text-muted-foreground">Sales & Listings</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-end text-sm text-muted-foreground mb-2">Last 5 months</div>
            {monthlyData.map((data, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{data.month}</span>
                  <span className="text-muted-foreground">{data.revenue}</span>
                </div>
                <div className="flex gap-2 items-center">
                  <Progress value={(data.listings / 6) * 100} className="h-3 flex-1" />
                  <span className="text-xs text-muted-foreground w-20">{data.listings} listings</span>
                </div>
                <div className="flex gap-2 items-center">
                  <Progress value={(data.sales / 4) * 100} className="h-3 flex-1" />
                  <span className="text-xs text-muted-foreground w-20">{data.sales} sales</span>
                </div>
                <div className="text-xs text-muted-foreground">{data.views} views</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Quick Stats
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {quickStats.map((stat, index) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold">{stat.value}</span>
                    <span className="text-sm text-muted-foreground">{stat.sublabel}</span>
                  </div>
                  <p className="text-sm font-medium">{stat.label}</p>
                  <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 hover:bg-muted/50 rounded-lg transition-colors">
                <div className={`p-2 rounded-full ${
                  activity.type === 'sale' ? 'bg-green-500/10' :
                  activity.type === 'enquiry' ? 'bg-blue-500/10' :
                  activity.type === 'visit' ? 'bg-purple-500/10' :
                  activity.type === 'listing' ? 'bg-orange-500/10' : 'bg-red-500/10'
                }`}>
                  {activity.type === 'sale' && <TrendingUp className="h-4 w-4 text-green-600" />}
                  {activity.type === 'enquiry' && <MessageSquare className="h-4 w-4 text-blue-600" />}
                  {activity.type === 'visit' && <Calendar className="h-4 w-4 text-purple-600" />}
                  {activity.type === 'listing' && <Home className="h-4 w-4 text-orange-600" />}
                  {activity.type === 'lead' && <Target className="h-4 w-4 text-red-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.text}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                  {activity.amount && <p className="text-sm font-semibold text-green-600 mt-1">{activity.amount}</p>}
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
            Top Performing Properties
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topProperties.map((property, index) => (
              <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                <div className="h-16 w-16 bg-muted rounded-lg" />
                <div className="flex-1">
                  <h4 className="font-semibold">{property.title}</h4>
                  <p className="text-sm text-muted-foreground">{property.location}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-sm font-semibold text-primary">{property.price}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      property.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {property.status}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">{property.views}</p>
                  <p className="text-xs text-muted-foreground">views</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
