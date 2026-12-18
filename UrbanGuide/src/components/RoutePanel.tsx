import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Route, MapPin, Navigation } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

interface RoutePanelProps {
  onRouteSearch: (source: string, destination: string, categories: string[]) => void;
  userLocation: { lat: number; lng: number } | null;
}

const CATEGORIES = [
  "Historical",
  "Religious",
  "Nature",
  "Entertainment",
  "Theatre",
  "Shopping",
  "Restaurant",
  "Cafe",
  "Street Food",
];

export const RoutePanel = ({ onRouteSearch, userLocation }: RoutePanelProps) => {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(CATEGORIES);

  const handleUseCurrentLocation = () => {
    if (userLocation) {
      setSource(`${userLocation.lat}, ${userLocation.lng}`);
    }
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleSearch = () => {
    if (source && destination) {
      onRouteSearch(source, destination, selectedCategories);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Route className="h-5 w-5" />
          Plan Your Route
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Source</label>
          <div className="flex gap-2">
            <Input
              placeholder="Enter starting point..."
              value={source}
              onChange={(e) => setSource(e.target.value)}
            />
            <Button
              onClick={handleUseCurrentLocation}
              variant="secondary"
              size="icon"
              disabled={!userLocation}
            >
              <Navigation className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Destination</label>
          <Input
            placeholder="Enter destination..."
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Attractions Along Route</label>
          <div className="grid grid-cols-2 gap-2 max-h-[200px] overflow-y-auto p-2 border rounded-md">
            {CATEGORIES.map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={category}
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={() => toggleCategory(category)}
                />
                <label
                  htmlFor={category}
                  className="text-sm cursor-pointer"
                >
                  {category}
                </label>
              </div>
            ))}
          </div>
        </div>

        <Button onClick={handleSearch} className="w-full" disabled={!source || !destination}>
          <MapPin className="h-4 w-4 mr-2" />
          Find Route with Attractions
        </Button>

        {selectedCategories.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {selectedCategories.map((cat) => (
              <Badge key={cat} variant="secondary" className="text-xs">
                {cat}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
