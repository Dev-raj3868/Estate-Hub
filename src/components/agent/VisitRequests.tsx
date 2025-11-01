import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Calendar as CalendarIcon, Clock, MapPin, User, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function VisitRequests() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [visits, setVisits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');

  useEffect(() => {
    if (user) {
      fetchVisits();
    }
  }, [user]);

  const fetchVisits = async () => {
    try {
      const { data: properties } = await supabase
        .from("properties")
        .select("id")
        .eq("agent_id", user?.id);

      if (properties && properties.length > 0) {
        const propertyIds = properties.map(p => p.id);
        const { data, error } = await supabase
          .from("bookings")
          .select(`
            *,
            property:properties(title, address, city, state),
            user:profiles!bookings_user_id_fkey(full_name, email, phone)
          `)
          .in("property_id", propertyIds)
          .order("visit_date", { ascending: true });

        if (error) throw error;
        setVisits(data || []);
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const updateVisitStatus = async (id: string, status: string) => {
    try {
      const { error } = await supabase
        .from("bookings")
        .update({ status })
        .eq("id", id);

      if (error) throw error;

      toast({
        title: "Success",
        description: `Visit ${status}`,
      });
      fetchVisits();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const filteredVisits = visits.filter(visit => {
    if (filter === 'all') return true;
    return visit.status === filter;
  });

  const upcomingVisits = filteredVisits.filter(visit => 
    new Date(visit.visit_date) >= new Date()
  );

  const pastVisits = filteredVisits.filter(visit => 
    new Date(visit.visit_date) < new Date()
  );

  if (loading) {
    return <div className="flex justify-center p-8">Loading visits...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Visit Requests</h2>
        <p className="text-muted-foreground">Manage property visit schedules</p>
      </div>

      <div className="flex gap-2">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          onClick={() => setFilter('all')}
        >
          All ({visits.length})
        </Button>
        <Button
          variant={filter === 'pending' ? 'default' : 'outline'}
          onClick={() => setFilter('pending')}
        >
          Pending ({visits.filter(v => v.status === 'pending').length})
        </Button>
        <Button
          variant={filter === 'confirmed' ? 'default' : 'outline'}
          onClick={() => setFilter('confirmed')}
        >
          Confirmed ({visits.filter(v => v.status === 'confirmed').length})
        </Button>
        <Button
          variant={filter === 'cancelled' ? 'default' : 'outline'}
          onClick={() => setFilter('cancelled')}
        >
          Cancelled ({visits.filter(v => v.status === 'cancelled').length})
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div>
            <h3 className="text-xl font-semibold mb-4">Upcoming Visits</h3>
            {upcomingVisits.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <CalendarIcon className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No upcoming visits</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {upcomingVisits.map((visit) => (
                  <Card key={visit.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-lg">{visit.property?.title}</h4>
                          <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                            <MapPin className="h-3 w-3" />
                            {visit.property?.address}, {visit.property?.city}
                          </p>
                        </div>
                        <Badge variant={
                          visit.status === 'confirmed' ? 'default' :
                          visit.status === 'pending' ? 'secondary' : 'destructive'
                        }>
                          {visit.status}
                        </Badge>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                          <span>{new Date(visit.visit_date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{new Date(visit.visit_date).toLocaleTimeString()}</span>
                        </div>
                      </div>

                      <div className="p-3 bg-muted/50 rounded-lg space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <User className="h-4 w-4" />
                          <span className="font-medium">{visit.user?.full_name}</span>
                        </div>
                        {visit.user?.phone && (
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-4 w-4" />
                            <span>{visit.user?.phone}</span>
                          </div>
                        )}
                      </div>

                      {visit.status === 'pending' && (
                        <div className="flex gap-2 mt-4">
                          <Button
                            size="sm"
                            onClick={() => updateVisitStatus(visit.id, 'confirmed')}
                          >
                            Confirm
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateVisitStatus(visit.id, 'cancelled')}
                          >
                            Cancel
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {pastVisits.length > 0 && (
            <div>
              <h3 className="text-xl font-semibold mb-4">Past Visits</h3>
              <div className="space-y-4">
                {pastVisits.slice(0, 5).map((visit) => (
                  <Card key={visit.id} className="opacity-75">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold">{visit.property?.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {new Date(visit.visit_date).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge variant="outline">{visit.status}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
