import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AddAgentDialog from "@/components/AddAgentDialog";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, Building2, Search, TrendingUp, Home as HomeIcon, Star } from "lucide-react";

interface Agent {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  avatar_url: string | null;
  company_name: string | null;
  license_number: string | null;
  bio: string | null;
}

export default function Agents() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("highest-rating");

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    try {
      const { data: agentRoles } = await (supabase as any)
        .from("user_roles")
        .select("user_id")
        .eq("role", "agent");

      if (agentRoles) {
        const agentIds = agentRoles.map((r: any) => r.user_id);
        const { data: profiles } = await (supabase as any)
          .from("profiles")
          .select("*")
          .in("id", agentIds);

        setAgents(profiles || []);
      }
    } catch (error) {
      console.error("Error fetching agents:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredAgents = agents.filter(agent =>
    agent.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.company_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = [
    { label: "Expert Agents", value: "8+", icon: HomeIcon },
    { label: "Total Sales", value: "₹1800+ Cr", icon: TrendingUp },
    { label: "Properties Sold", value: "1100+", icon: Building2 },
    { label: "Average Rating", value: "4.8", icon: Star },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-20">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
            <HomeIcon className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Expert Agents
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
            Meet our experienced team of real estate professionals dedicated to helping you achieve your property goals across India. Each agent brings specialized expertise and local market knowledge.
          </p>
          <AddAgentDialog onAgentAdded={fetchAgents} />
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-2">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 mb-3">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-3xl font-bold mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search and Filter Section */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="relative md:col-span-2">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search agents..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="highest-rating">Highest Rating</SelectItem>
                  <SelectItem value="most-experience">Most Experience</SelectItem>
                  <SelectItem value="highest-sales">Highest Sales</SelectItem>
                  <SelectItem value="name-az">Name (A-Z)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Agents Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-48 bg-muted rounded-lg mb-4" />
                  <div className="h-6 bg-muted rounded mb-2" />
                  <div className="h-4 bg-muted rounded w-2/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAgents.map((agent) => (
              <Card key={agent.id} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <Avatar className="w-24 h-24 mx-auto mb-4 ring-4 ring-primary/10">
                      <AvatarImage src={agent.avatar_url || ""} alt={agent.full_name} />
                      <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                        {agent.full_name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    
                    <h3 className="font-bold text-xl mb-1">{agent.full_name}</h3>
                    
                    {agent.license_number && (
                      <Badge variant="secondary" className="mb-2">
                        Lic. {agent.license_number}
                      </Badge>
                    )}
                  </div>
                  
                  {agent.bio && (
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3 text-center">
                      {agent.bio}
                    </p>
                  )}
                  
                  <div className="space-y-3 pt-4 border-t">
                    {agent.email && (
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="truncate">{agent.email}</span>
                      </div>
                    )}
                    {agent.phone && (
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{agent.phone}</span>
                      </div>
                    )}
                    {agent.company_name && (
                      <div className="flex items-center gap-2 text-sm">
                        <Building2 className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{agent.company_name}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
