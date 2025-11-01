import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, CheckCircle } from "lucide-react";

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [property, setProperty] = useState<any>(null);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }
    if (id) {
      fetchProperty();
    }
  }, [id, user]);

  const fetchProperty = async () => {
    try {
      const { data } = await (supabase as any)
        .from("properties")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      setProperty(data);
    } catch (error) {
      console.error("Error fetching property:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !date) return;

    setIsSubmitting(true);

    try {
      const { error } = await (supabase as any)
        .from("bookings")
        .insert({
          property_id: id,
          user_id: user.id,
          visit_date: date.toISOString(),
          notes,
          status: "pending",
          payment_status: "pending",
          amount: 100
        });

      if (error) throw error;

      setBookingComplete(true);
      toast({
        title: "Visit scheduled!",
        description: "The agent will contact you soon to confirm your visit."
      });
    } catch (error: any) {
      toast({
        title: "Booking failed",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (bookingComplete) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-16">
          <Card className="max-w-2xl mx-auto text-center">
            <CardContent className="py-16">
              <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">Booking Confirmed!</h2>
              <p className="text-muted-foreground mb-8">
                Your visit has been scheduled. The property agent will contact you shortly to confirm the details.
              </p>
              <div className="flex gap-4 justify-center">
                <Button onClick={() => navigate("/")}>Back to Home</Button>
                <Button variant="outline" onClick={() => navigate(`/property/${id}`)}>
                  View Property
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>

        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl">Schedule Property Visit</CardTitle>
              <CardDescription>
                {property && `${property.title} - ${property.city}, ${property.state}`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label>Select Visit Date</Label>
                  <div className="flex justify-center border rounded-lg p-4">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      disabled={(date) => date < new Date()}
                      className="rounded-md"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any specific requirements or questions..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={4}
                  />
                </div>

                <div className="bg-secondary/20 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Booking Fee</h4>
                  <p className="text-2xl font-bold text-primary">$100</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Refundable booking deposit
                  </p>
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting || !date}>
                  {isSubmitting ? "Processing..." : "Confirm Booking & Pay"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
