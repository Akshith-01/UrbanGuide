import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const attractions = [
  { name: "Charminar", rating: 4.8 },
  { name: "Golconda Fort", rating: 4.7 },
  { name: "Hussain Sagar", rating: 4.6 },
  { name: "Ramoji Film City", rating: 4.9 },
  { name: "Salar Jung Museum", rating: 4.5 },
  { name: "Birla Mandir", rating: 4.7 }
];

const Attractions = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Popular Attractions</h2>
          <p className="text-lg text-muted-foreground">
            Must-visit landmarks in the City of Pearls
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {attractions.map((attraction, index) => (
            <Card 
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer border-border"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {attraction.name}
                  </h3>
                  <Badge variant="secondary" className="gap-1">
                    <Star className="w-3 h-3 fill-primary text-primary" />
                    {attraction.rating}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Attractions;
