import { Building2, Users, Home, Award } from "lucide-react";

const stats = [
  { icon: Building2, value: "5000+", label: "Properties Listed" },
  { icon: Users, value: "2000+", label: "Happy Clients" },
  { icon: Home, value: "1500+", label: "Properties Sold" },
  { icon: Award, value: "500+", label: "Trusted Agents" }
];

export default function Stats() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-sky-blue/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group hover:scale-110 transition-transform duration-300">
              <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-elegant group-hover:shadow-glow">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="text-4xl font-bold bg-gradient-to-r from-primary to-sky-blue bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
