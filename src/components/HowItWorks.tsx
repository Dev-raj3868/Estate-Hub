import { Search, Calendar, Home, Key } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Search Properties",
    description: "Browse through thousands of verified listings tailored to your needs"
  },
  {
    icon: Calendar,
    title: "Schedule Visit",
    description: "Book property visits at your convenience with our agents"
  },
  {
    icon: Home,
    title: "Virtual Tours",
    description: "Take 360° virtual tours from the comfort of your home"
  },
  {
    icon: Key,
    title: "Close the Deal",
    description: "Complete paperwork and move into your dream property"
  }
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your journey to finding the perfect property is just four simple steps away
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-center space-y-4">
                <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-primary to-sky-blue flex items-center justify-center relative">
                  <step.icon className="w-10 h-10 text-white" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center font-bold text-primary">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
