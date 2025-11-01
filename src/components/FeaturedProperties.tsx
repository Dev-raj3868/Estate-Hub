import PropertyCard from "./PropertyCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";

const FeaturedProperties = () => {
  const properties = [
    {
      image: property1,
      title: "Modern Apartment in Downtown",
      location: "New York, NY",
      price: "$450,000",
      beds: 3,
      baths: 2,
      sqft: 1850,
      type: "For Sale",
    },
    {
      image: property2,
      title: "Luxury Villa with Pool",
      location: "Los Angeles, CA",
      price: "$3,200",
      beds: 5,
      baths: 4,
      sqft: 3200,
      type: "For Rent",
    },
    {
      image: property3,
      title: "Commercial Office Space",
      location: "San Francisco, CA",
      price: "$1,200,000",
      beds: 0,
      baths: 3,
      sqft: 4500,
      type: "For Sale",
    },
  ];

  return (
    <section id="properties" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Properties
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our handpicked selection of premium properties perfect for your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {properties.map((property, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <PropertyCard {...property} />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline">
            View All Properties
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
