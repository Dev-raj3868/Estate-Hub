import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Bed, Bath, Ruler } from "lucide-react";

interface PropertyCardProps {
  id?: string;
  image: string;
  title: string;
  price: string;
  location: string;
  beds: number;
  baths: number;
  sqft: number;
  type: string;
}

export default function PropertyCard({
  id,
  image,
  title,
  price,
  location,
  beds,
  baths,
  sqft,
  type
}: PropertyCardProps) {
  const navigate = useNavigate();

  return (
    <Card className="group overflow-hidden hover:shadow-elegant transition-all duration-300 hover:scale-105 cursor-pointer">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
          {type}
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-xl mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <div className="flex items-center text-muted-foreground text-sm mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          <span>{location}</span>
        </div>
        <div className="flex items-center justify-between text-sm mb-4">
          <div className="flex items-center gap-1">
            <Bed className="w-4 h-4 text-primary" />
            <span>{beds}</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="w-4 h-4 text-primary" />
            <span>{baths}</span>
          </div>
          <div className="flex items-center gap-1">
            <Ruler className="w-4 h-4 text-primary" />
            <span>{sqft} sq ft</span>
          </div>
        </div>
        <div className="text-2xl font-bold text-primary">{price}</div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full" 
          onClick={() => id ? navigate(`/property/${id}`) : null}
          disabled={!id}
        >
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
