import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navigation, Clock, MapPin } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface DirectionsPanelProps {
  directions: {
    distance: string;
    duration: string;
    steps: Array<{
      instruction: string;
      distance: string;
      duration: string;
    }>;
  } | null;
  waypoints?: Array<{
    name: string;
    category: string;
  }>;
}

export const DirectionsPanel = ({ directions, waypoints }: DirectionsPanelProps) => {
  if (!directions) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Navigation className="h-5 w-5" />
          Directions
        </CardTitle>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {directions.distance}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {directions.duration}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px]">
          <div className="space-y-3">
            {waypoints && waypoints.length > 0 && (
              <div className="mb-4">
                <p className="text-sm font-medium mb-2">Stops along the way:</p>
                <div className="space-y-1">
                  {waypoints.map((waypoint, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {waypoint.category}
                      </Badge>
                      <span className="text-sm">{waypoint.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {directions.steps.map((step, idx) => (
              <div key={idx} className="flex gap-3 pb-3 border-b last:border-b-0">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <div
                    className="text-sm"
                    dangerouslySetInnerHTML={{ __html: step.instruction }}
                  />
                  <div className="flex gap-3 mt-1 text-xs text-muted-foreground">
                    <span>{step.distance}</span>
                    <span>{step.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
