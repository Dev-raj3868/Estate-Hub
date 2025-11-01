import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Users, Mail, Phone, Building2, Trash2 } from "lucide-react";

export default function ManageAgents() {
  const { toast } = useToast();
  const [agents, setAgents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    setLoading(true);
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

      // Fetch property counts for each agent
      const agentsWithStats = await Promise.all(
        (profiles || []).map(async (agent: any) => {
          const { data: properties } = await (supabase as any)
            .from("properties")
            .select("id, status")
            .eq("agent_id", agent.id);

          return {
            ...agent,
            totalProperties: properties?.length || 0,
            activeProperties: properties?.filter((p: any) => p.status === "approved").length || 0,
          };
        })
      );

      setAgents(agentsWithStats);
    }
    setLoading(false);
  };

  const handleRemoveAgent = async (agentId: string) => {
    if (!confirm("Are you sure you want to remove this agent?")) return;

    try {
      const { error } = await (supabase as any)
        .from("user_roles")
        .delete()
        .eq("user_id", agentId)
        .eq("role", "agent");

      if (error) throw error;

      toast({
        title: "Success",
        description: "Agent removed successfully",
      });
      fetchAgents();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading agents...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <Users className="w-6 h-6" />
        <h2 className="text-2xl font-bold">Manage Agents</h2>
      </div>

      {agents.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Users className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="font-semibold text-lg mb-2">No agents yet</h3>
            <p className="text-muted-foreground">Add agents from the Agents page</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {agents.map((agent) => (
            <Card key={agent.id}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={agent.avatar_url} />
                    <AvatarFallback className="text-xl">
                      {agent.full_name?.split(" ").map((n: string) => n[0]).join("") || "A"}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-lg">{agent.full_name}</h3>
                        {agent.license_number && (
                          <Badge variant="secondary" className="mt-1">
                            Lic. {agent.license_number}
                          </Badge>
                        )}
                      </div>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleRemoveAgent(agent.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="w-4 h-4 text-primary" />
                          <span>{agent.email}</span>
                        </div>
                        {agent.phone && (
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="w-4 h-4 text-primary" />
                            <span>{agent.phone}</span>
                          </div>
                        )}
                        {agent.company_name && (
                          <div className="flex items-center gap-2 text-sm">
                            <Building2 className="w-4 h-4 text-primary" />
                            <span>{agent.company_name}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Total Properties:</span>
                          <span className="font-semibold">{agent.totalProperties}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Active Listings:</span>
                          <span className="font-semibold text-green-600">
                            {agent.activeProperties}
                          </span>
                        </div>
                      </div>
                    </div>

                    {agent.bio && (
                      <p className="text-sm text-muted-foreground mt-3 line-clamp-2">
                        {agent.bio}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
