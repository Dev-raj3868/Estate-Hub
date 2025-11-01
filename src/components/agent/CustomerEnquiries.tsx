import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { MessageSquare, Phone, Mail, Calendar, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CustomerEnquiries() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (user) {
      fetchEnquiries();
    }
  }, [user]);

  const fetchEnquiries = async () => {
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
            property:properties(title, address, price),
            user:profiles!bookings_user_id_fkey(full_name, email, phone)
          `)
          .in("property_id", propertyIds)
          .order("created_at", { ascending: false });

        if (error) throw error;
        setEnquiries(data || []);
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

  const updateEnquiryStatus = async (id: string, status: string) => {
    try {
      const { error } = await supabase
        .from("bookings")
        .update({ status })
        .eq("id", id);

      if (error) throw error;

      toast({
        title: "Success",
        description: `Enquiry marked as ${status}`,
      });
      fetchEnquiries();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const filteredEnquiries = enquiries.filter(enquiry =>
    enquiry.property?.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    enquiry.user?.full_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="flex justify-center p-8">Loading enquiries...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Customer Enquiries</h2>
          <p className="text-muted-foreground">Manage and respond to customer enquiries</p>
        </div>
        <Badge variant="secondary" className="text-lg px-4 py-2">
          {filteredEnquiries.length} Total
        </Badge>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by property or customer name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {filteredEnquiries.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">No enquiries yet</h3>
            <p className="text-muted-foreground">Customer enquiries will appear here</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {filteredEnquiries.map((enquiry) => (
            <Card key={enquiry.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-xl">{enquiry.property?.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{enquiry.property?.address}</p>
                    <p className="text-lg font-semibold text-primary">
                      ₹{(enquiry.property?.price / 10000000).toFixed(2)} Cr
                    </p>
                  </div>
                  <Badge variant={
                    enquiry.status === 'confirmed' ? 'default' :
                    enquiry.status === 'pending' ? 'secondary' : 'destructive'
                  }>
                    {enquiry.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                  <div className="space-y-2">
                    <h4 className="font-semibold flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      Customer Details
                    </h4>
                    <p className="text-sm">
                      <span className="font-medium">Name:</span> {enquiry.user?.full_name}
                    </p>
                    <p className="text-sm flex items-center gap-2">
                      <Mail className="h-3 w-3" />
                      {enquiry.user?.email}
                    </p>
                    {enquiry.user?.phone && (
                      <p className="text-sm flex items-center gap-2">
                        <Phone className="h-3 w-3" />
                        {enquiry.user?.phone}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Visit Details
                    </h4>
                    <p className="text-sm">
                      <span className="font-medium">Date:</span>{" "}
                      {new Date(enquiry.visit_date).toLocaleDateString()}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Submitted:</span>{" "}
                      {new Date(enquiry.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {enquiry.notes && (
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h4 className="font-semibold mb-2">Notes</h4>
                    <p className="text-sm text-muted-foreground">{enquiry.notes}</p>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => updateEnquiryStatus(enquiry.id, 'confirmed')}
                    disabled={enquiry.status === 'confirmed'}
                  >
                    Confirm Visit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateEnquiryStatus(enquiry.id, 'cancelled')}
                    disabled={enquiry.status === 'cancelled'}
                  >
                    Cancel
                  </Button>
                  <Button size="sm" variant="secondary" asChild>
                    <a href={`mailto:${enquiry.user?.email}`}>
                      <Mail className="h-4 w-4 mr-2" />
                      Email Customer
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
