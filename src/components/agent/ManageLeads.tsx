import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Target, Calendar, Phone, Mail, MapPin } from "lucide-react";

export default function ManageLeads() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const fetchBookings = async () => {
    if (!user) return;

    setLoading(true);
    const { data: properties } = await (supabase as any)
      .from("properties")
      .select("id")
      .eq("agent_id", user.id);

    if (properties) {
      const propertyIds = properties.map((p: any) => p.id);
      const { data } = await (supabase as any)
        .from("bookings")
        .select(`
          *,
          properties (
            title,
            address,
            city,
            state
          ),
          profiles (
            full_name,
            email,
            phone
          )
        `)
        .in("property_id", propertyIds)
        .order("created_at", { ascending: false });

      setBookings(data || []);
    }
    setLoading(false);
  };

  const updateBookingStatus = async (id: string, status: string) => {
    const { error } = await (supabase as any)
      .from("bookings")
      .update({ status })
      .eq("id", id);

    if (!error) {
      fetchBookings();
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading leads...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <Target className="w-6 h-6" />
        <h2 className="text-2xl font-bold">Manage Leads</h2>
      </div>

      {bookings.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Target className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="font-semibold text-lg mb-2">No leads yet</h3>
            <p className="text-muted-foreground">
              Customer enquiries will appear here
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {bookings.map((booking: any) => (
            <Card key={booking.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg mb-1">
                      {booking.properties?.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <MapPin className="w-4 h-4" />
                      <span>
                        {booking.properties?.address}, {booking.properties?.city}
                      </span>
                    </div>
                  </div>
                  <Badge
                    variant={
                      booking.status === "confirmed"
                        ? "default"
                        : booking.status === "pending"
                        ? "secondary"
                        : "destructive"
                    }
                  >
                    {booking.status}
                  </Badge>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4 p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="text-sm font-semibold mb-2">Customer Details</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4" />
                        <span>{booking.profiles?.email}</span>
                      </div>
                      {booking.profiles?.phone && (
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="w-4 h-4" />
                          <span>{booking.profiles.phone}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold mb-2">Visit Details</p>
                    <div className="flex items-center gap-2 text-sm mb-2">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(booking.visit_date).toLocaleDateString("en-IN", {
                          dateStyle: "long",
                        })}
                      </span>
                    </div>
                    {booking.notes && (
                      <p className="text-sm text-muted-foreground">{booking.notes}</p>
                    )}
                  </div>
                </div>

                {booking.status === "pending" && (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => updateBookingStatus(booking.id, "confirmed")}
                    >
                      Confirm
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => updateBookingStatus(booking.id, "cancelled")}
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
  );
}
