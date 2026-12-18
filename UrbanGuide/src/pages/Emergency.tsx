import { Phone, Hospital, Shield, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

const emergencyServices = [
  {
    category: "Emergency Helplines",
    icon: Phone,
    services: [
      { name: "Police", number: "100" },
      { name: "Ambulance", number: "108" },
      { name: "Fire", number: "101" },
      { name: "Women Helpline", number: "181" },
    ]
  },
  {
    category: "Hospitals",
    icon: Hospital,
    services: [
      { name: "Apollo Hospital", number: "+91 40 2360 7777", location: "Jubilee Hills" },
      { name: "Yashoda Hospital", number: "+91 40 6847 7777", location: "Somajiguda" },
      { name: "KIMS Hospital", number: "+91 40 4488 5555", location: "Secunderabad" },
      { name: "Care Hospital", number: "+91 40 6165 6565", location: "Banjara Hills" },
    ]
  },
  {
    category: "Police Stations",
    icon: Shield,
    services: [
      { name: "Banjara Hills PS", number: "+91 40 2339 0765", location: "Banjara Hills" },
      { name: "Punjagutta PS", number: "+91 40 2340 6293", location: "Punjagutta" },
      { name: "Abids PS", number: "+91 40 2475 5310", location: "Abids" },
      { name: "Cyber Crime", number: "+91 40 2785 4040", location: "CCS Office" },
    ]
  }
];

const Emergency = () => {
  const callNumber = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  const showLocation = (location: string) => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location + " Hyderabad")}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 lg:px-8 pt-24 pb-12">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-destructive/10 mb-4">
            <Phone className="w-8 h-8 text-destructive" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Emergency Services</h1>
          <p className="text-lg text-muted-foreground">
            Quick access to emergency contacts and services in Hyderabad
          </p>
        </div>

        <div className="grid gap-8">
          {emergencyServices.map((category, idx) => (
            <Card key={idx} className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <category.icon className="w-6 h-6 text-primary" />
                  </div>
                  {category.category}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {category.services.map((service, index) => (
                    <Card key={index} className="bg-muted/50">
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-2">{service.name}</h3>
                        {'location' in service && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                            <MapPin className="w-3 h-3" />
                            {service.location}
                          </div>
                        )}
                        <div className="flex gap-2">
                          <Button
                            onClick={() => callNumber(service.number)}
                            className="flex-1 gap-2"
                            size="sm"
                          >
                            <Phone className="w-3 h-3" />
                            Call {service.number}
                          </Button>
                          {'location' in service && (
                            <Button
                              onClick={() => showLocation(service.location)}
                              variant="outline"
                              size="sm"
                            >
                              <MapPin className="w-3 h-3" />
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8 bg-primary/5 border-primary/20">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Safety Tips
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Keep emergency numbers saved in your phone</li>
              <li>• Share your location with trusted contacts when traveling</li>
              <li>• Always carry identification documents</li>
              <li>• Use official transportation services</li>
              <li>• In case of emergency, dial 112 for integrated emergency response</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Emergency;