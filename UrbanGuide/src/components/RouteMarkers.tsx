import { Marker, Popup, Polyline } from "react-leaflet";
import { Badge } from "@/components/ui/badge";

interface Place {
  name: string;
  lat: number;
  lng: number;
  category: string;
  distance?: number;
}

interface RouteMarkersProps {
  sourcePlace: Place;
  destinationPlace: Place;
  routePlaces: Place[];
  routeCoordinates: [number, number][];
}

export const RouteMarkers = ({ sourcePlace, destinationPlace, routePlaces, routeCoordinates }: RouteMarkersProps) => {
  return (
    <>
      <Marker position={[sourcePlace.lat, sourcePlace.lng]}>
        <Popup><strong>Start:</strong> {sourcePlace.name}</Popup>
      </Marker>
      <Marker position={[destinationPlace.lat, destinationPlace.lng]}>
        <Popup><strong>End:</strong> {destinationPlace.name}</Popup>
      </Marker>
      {routePlaces.map((place, idx) => (
        <Marker key={idx} position={[place.lat, place.lng]}>
          <Popup>{place.name} ({place.category})</Popup>
        </Marker>
      ))}
      {routeCoordinates.length > 1 && (
        <Polyline
          positions={routeCoordinates}
          pathOptions={{ color: "hsl(var(--primary))", weight: 4 }}
        />
      )}
    </>
  );
};
