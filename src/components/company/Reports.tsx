import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, TrendingUp, Users, Home, DollarSign } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function Reports() {
  const reports = [
    { title: "Monthly Sales Report", description: "Detailed sales analysis for the current month", icon: DollarSign, lastGenerated: "2 days ago" },
    { title: "Agent Performance", description: "Individual agent metrics and comparisons", icon: Users, lastGenerated: "5 days ago" },
    { title: "Property Analytics", description: "Property listing performance and insights", icon: Home, lastGenerated: "1 week ago" },
    { title: "Revenue Forecast", description: "Projected revenue for next quarter", icon: TrendingUp, lastGenerated: "3 days ago" },
  ];

  const quickStats = [
    { label: "Total Revenue This Month", value: "₹250 Cr", change: "+15.8%", trend: "up" },
    { label: "Properties Sold", value: "12", change: "+20%", trend: "up" },
    { label: "Active Agents", value: "8", change: "0%", trend: "neutral" },
    { label: "Average Deal Size", value: "₹20.8 Cr", change: "+5.2%", trend: "up" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Reports & Analytics</h2>
        <p className="text-muted-foreground">Generate and download company reports</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
                <div className="flex items-center gap-2">
                  <span className={`text-sm ${
                    stat.trend === 'up' ? 'text-green-600' : 
                    stat.trend === 'down' ? 'text-red-600' : 'text-muted-foreground'
                  }`}>
                    {stat.change}
                  </span>
                  {stat.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-600" />}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Performance Metrics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Sales Target Achievement</span>
              <span className="text-sm font-bold">78%</span>
            </div>
            <Progress value={78} />
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Agent Productivity</span>
              <span className="text-sm font-bold">85%</span>
            </div>
            <Progress value={85} />
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Customer Satisfaction</span>
              <span className="text-sm font-bold">94%</span>
            </div>
            <Progress value={94} />
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Property Approval Rate</span>
              <span className="text-sm font-bold">92%</span>
            </div>
            <Progress value={92} />
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        {reports.map((report, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <report.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 space-y-2">
                  <h3 className="font-semibold">{report.title}</h3>
                  <p className="text-sm text-muted-foreground">{report.description}</p>
                  <p className="text-xs text-muted-foreground">Last generated: {report.lastGenerated}</p>
                  <div className="flex gap-2 pt-2">
                    <Button size="sm">
                      <FileText className="h-4 w-4 mr-2" />
                      Generate
                    </Button>
                    <Button size="sm" variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Custom Report Builder</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Create custom reports with specific metrics and date ranges
          </p>
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Create Custom Report
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
