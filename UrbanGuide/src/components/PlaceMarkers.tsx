import { Marker, Popup } from "react-leaflet";
import { Badge } from "@/components/ui/badge";

interface Place {
  name: string;
  lat: number;
  lng: number;
  category: string;
  distance?: number;
}

interface PlaceMarkersProps {
  places: Place[];
  onPlaceSelect: (place: Place) => void;
}

export const PlaceMarkers = ({ places, onPlaceSelect }: PlaceMarkersProps) => {
  return (
    <>
      {places.map((place, idx) => (
        <Marker
          key={idx}
          position={[place.lat, place.lng]}
          eventHandlers={{
            click: () => onPlaceSelect(place),
          }}
        >
          <Popup>
            <div className="text-sm">
              <strong>{place.name}</strong>
              <br />
              <Badge variant="secondary" className="text-xs mt-1">
                {place.category}
              </Badge>
              {place.distance && (
                <p className="text-xs text-muted-foreground mt-1">
                  {place.distance.toFixed(1)} km away
                </p>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
};
