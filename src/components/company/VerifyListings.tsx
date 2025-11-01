import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Home, MapPin, Check, X, Eye } from "lucide-react";

export default function VerifyListings() {
  const { toast } = useToast();
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("pending");

  useEffect(() => {
    fetchProperties();
  }, [filter]);

  const fetchProperties = async () => {
    setLoading(true);
    
    let query = (supabase as any)
      .from("properties")
      .select(`
        *,
        profiles (
          full_name,
          email
        )
      `)
      .order("created_at", { ascending: false });

    if (filter !== "all") {
      query = query.eq("status", filter);
    }

    const { data } = await query;
    setProperties(data || []);
    setLoading(false);
  };

  const updatePropertyStatus = async (id: string, status: "approved" | "rejected") => {
    try {
      const { error } = await (supabase as any)
        .from("properties")
        .update({ status })
        .eq("id", id);

      if (error) throw error;

      toast({
        title: "Success",
        description: `Property ${status} successfully`,
      });
      fetchProperties();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const filterButtons = [
    { label: "Pending", value: "pending" as const, count: properties.filter((p) => p.status === "pending").length },
    { label: "Approved", value: "approved" as const, count: properties.filter((p) => p.status === "approved").length },
    { label: "Rejected", value: "rejected" as const, count: properties.filter((p) => p.status === "rejected").length },
    { label: "All", value: "all" as const, count: properties.length },
  ];

  if (loading) {
    return <div className="text-center py-12">Loading properties...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Eye className="w-6 h-6" />
          <h2 className="text-2xl font-bold">Verify Listings</h2>
        </div>
        <div className="flex gap-2">
          {filterButtons.map((btn) => (
            <Button
              key={btn.value}
              size="sm"
              variant={filter === btn.value ? "default" : "outline"}
              onClick={() => setFilter(btn.value)}
            >
              {btn.label}
              {btn.value !== "all" && (
                <Badge variant="secondary" className="ml-2">
                  {btn.count}
                </Badge>
              )}
            </Button>
          ))}
        </div>
      </div>

      {properties.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Eye className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="font-semibold text-lg mb-2">No properties to verify</h3>
            <p className="text-muted-foreground">
              {filter === "pending"
                ? "All properties have been reviewed"
                : `No ${filter} properties found`}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {properties.map((property) => (
            <Card key={property.id}>
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="w-32 h-32 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                    <Home className="w-12 h-12 text-muted-foreground" />
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-lg">{property.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          Agent: {property.profiles?.full_name}
                        </p>
                      </div>
                      <Badge
                        variant={
                          property.status === "approved"
                            ? "default"
                            : property.status === "pending"
                            ? "secondary"
                            : "destructive"
                        }
                      >
                        {property.status}
                      </Badge>
                    </div>

                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {property.description}
                    </p>

                    <div className="grid md:grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>
                          {property.address}, {property.city}, {property.state}
                        </span>
                      </div>
                      <div className="text-sm">
                        <span className="text-muted-foreground">Price: </span>
                        <span className="font-semibold text-primary">
                          ₹{property.price.toLocaleString()}
                        </span>
                      </div>
                      <div className="text-sm">
                        <span className="text-muted-foreground">Type: </span>
                        <span className="font-medium">{property.property_type}</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-muted-foreground">Listing: </span>
                        <span className="font-medium">{property.listing_type}</span>
                      </div>
                      {property.bedrooms && (
                        <div className="text-sm">
                          <span className="text-muted-foreground">Bedrooms: </span>
                          <span className="font-medium">{property.bedrooms}</span>
                        </div>
                      )}
                      {property.area && (
                        <div className="text-sm">
                          <span className="text-muted-foreground">Area: </span>
                          <span className="font-medium">{property.area} sq ft</span>
                        </div>
                      )}
                    </div>

                    {property.status === "pending" && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => updatePropertyStatus(property.id, "approved")}
                        >
                          <Check className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => updatePropertyStatus(property.id, "rejected")}
                        >
                          <X className="w-4 h-4 mr-2" />
                          Reject
                        </Button>
                      </div>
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
