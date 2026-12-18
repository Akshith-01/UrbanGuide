import mapIcon from "@/assets/map-icon.png";
import aiIcon from "@/assets/ai-icon.png";
import emergencyIcon from "@/assets/emergency-icon.png";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: mapIcon,
    title: "Interactive Map",
    description: "Navigate to iconic attractions like Charminar, Golconda Fort, and Ramoji Film City with real-time directions"
  },
  {
    icon: aiIcon,
    title: "AI Recommendations",
    description: "Get personalized suggestions for authentic Hyderabadi food, cultural sites, and hidden gems based on your interests"
  },
  {
    icon: emergencyIcon,
    title: "Emergency Services",
    description: "Quick access to nearby hospitals, police stations, and helpline numbers for your safety and peace of mind"
  }
];

const Features = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Explore with Ease</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to make the most of your Hyderabad experience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-gradient-to-b from-card to-background"
            >
              <CardContent className="pt-12 pb-8 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center p-4">
                    <img 
                      src={feature.icon} 
                      alt={feature.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
