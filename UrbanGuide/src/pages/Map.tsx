import { useState, useEffect, useRef } from "react";
import { MapPin, Navigation, Search, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import { RoutePanel } from "@/components/RoutePanel";
import { DirectionsPanel } from "@/components/DirectionsPanel";
import { findAttractionsAlongRoute } from "@/utils/routeOptimization";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Map = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [attractions, setAttractions] = useState<Array<{ name: string; category: string; distance: string; lat: number; lng: number }>>([]);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const directionsRendererRef = useRef<any>(null);
  const [directions, setDirections] = useState<any>(null);
  const [routeWaypoints, setRouteWaypoints] = useState<any[]>([]);

  const attractionLocations = [
    // Historical & Cultural
    { name: "Charminar", lat: 17.361564, lng: 78.474706, category: "Historical" },
    { name: "Golconda Fort", lat: 17.383333, lng: 78.401111, category: "Historical" },
    { name: "Salar Jung Museum", lat: 17.371347, lng: 78.480141, category: "Museum" },
    { name: "Qutb Shahi Tombs", lat: 17.390244, lng: 78.390369, category: "Historical" },
    { name: "Chowmahalla Palace", lat: 17.363632, lng: 78.473511, category: "Historical" },
    
    // Religious Sites
    { name: "Birla Mandir", lat: 17.4063, lng: 78.4691, category: "Religious" },
    { name: "Mecca Masjid", lat: 17.360844, lng: 78.473373, category: "Religious" },
    { name: "Chilkur Balaji Temple", lat: 17.372994, lng: 78.344917, category: "Religious" },
    
    // Nature & Parks
    { name: "Hussain Sagar", lat: 17.4239, lng: 78.4738, category: "Nature" },
    { name: "Lumbini Park", lat: 17.415083, lng: 78.470261, category: "Nature" },
    { name: "KBR National Park", lat: 17.423056, lng: 78.408333, category: "Nature" },
    { name: "Nehru Zoological Park", lat: 17.348333, lng: 78.451944, category: "Nature" },
    
    // Entertainment
    { name: "Ramoji Film City", lat: 17.254375, lng: 78.681792, category: "Entertainment" },
    { name: "Wonderla Amusement Park", lat: 17.311667, lng: 78.147222, category: "Entertainment" },
    { name: "Snow World", lat: 17.386389, lng: 78.484722, category: "Entertainment" },
    
    // Theatres
    { name: "INOX GVK One", lat: 17.428611, lng: 78.461944, category: "Theatre" },
    { name: "PVR Inorbit", lat: 17.442500, lng: 78.385556, category: "Theatre" },
    { name: "AMB Cinemas", lat: 17.436111, lng: 78.448056, category: "Theatre" },
    { name: "Prasads IMAX", lat: 17.425833, lng: 78.467222, category: "Theatre" },
    { name: "Asian Cinemas", lat: 17.365833, lng: 78.469167, category: "Theatre" },
    { name: "Sandhya 70MM", lat: 17.398056, lng: 78.497222, category: "Theatre" },
    
    // Shopping
    { name: "GVK One Mall", lat: 17.428889, lng: 78.461667, category: "Shopping" },
    { name: "Inorbit Mall", lat: 17.442778, lng: 78.385833, category: "Shopping" },
    { name: "Laad Bazaar", lat: 17.362889, lng: 78.475278, category: "Shopping" },
    { name: "Forum Sujana Mall", lat: 17.437222, lng: 78.449167, category: "Shopping" },
    
    // Restaurants - Biryani
    { name: "Paradise Biryani", lat: 17.410833, lng: 78.476111, category: "Restaurant" },
    { name: "Bawarchi Restaurant", lat: 17.399444, lng: 78.496944, category: "Restaurant" },
    { name: "Shah Ghouse", lat: 17.375833, lng: 78.489167, category: "Restaurant" },
    
    // Restaurants - Fine Dining
    { name: "Jewel of Nizam", lat: 17.430278, lng: 78.385833, category: "Restaurant" },
    { name: "Olive Bistro", lat: 17.433056, lng: 78.398889, category: "Restaurant" },
    { name: "Fusion 9", lat: 17.443333, lng: 78.380278, category: "Restaurant" },
    
    // Cafes
    { name: "Café Bahar", lat: 17.381944, lng: 78.480833, category: "Cafe" },
    { name: "Roastery Coffee House", lat: 17.432222, lng: 78.399444, category: "Cafe" },
    { name: "Concu Bakery", lat: 17.435556, lng: 78.448333, category: "Cafe" },
    { name: "Third Wave Coffee", lat: 17.436111, lng: 78.398889, category: "Cafe" },
    { name: "Autumn Leaf Café", lat: 17.443889, lng: 78.374722, category: "Cafe" },
    
    // Street Food
    { name: "Gokul Chat", lat: 17.363056, lng: 78.474167, category: "Street Food" },
    { name: "Karachi Bakery", lat: 17.442222, lng: 78.475833, category: "Bakery" },
    { name: "Ohri's Jiva Imperia", lat: 17.428333, lng: 78.461389, category: "Restaurant" },
  ];

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const initMap = () => {
      if (!window.google) {
        setTimeout(initMap, 100);
        return;
      }

      const hyderabadCenter = { lat: 17.385044, lng: 78.486671 };
      
      const map = new window.google.maps.Map(mapRef.current!, {
        center: hyderabadCenter,
        zoom: 12,
        styles: [
          {
            featureType: "poi",
            elementType: "labels",
            stylers: [{ visibility: "on" }],
          },
        ],
      });

      mapInstanceRef.current = map;

      // Initialize directions renderer
      directionsRendererRef.current = new window.google.maps.DirectionsRenderer({
        map: map,
        suppressMarkers: false,
        polylineOptions: {
          strokeColor: "hsl(var(--primary))",
          strokeWeight: 4,
        },
      });

      attractionLocations.forEach((location) => {
        const marker = new window.google.maps.Marker({
          position: { lat: location.lat, lng: location.lng },
          map: map,
          title: location.name,
        });

        const infoWindow = new window.google.maps.InfoWindow({
          content: `<div style="padding: 8px;"><strong>${location.name}</strong><br/><span style="color: #666; font-size: 12px;">${location.category}</span></div>`,
        });

        marker.addListener("click", () => {
          infoWindow.open(map, marker);
        });

        markersRef.current.push(marker);
      });

      updateAttractionsList(hyderabadCenter, attractionLocations);
    };

    initMap();
  }, []);

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const updateAttractionsList = (
    center: { lat: number; lng: number },
    locations: Array<{ name: string; lat: number; lng: number; category: string }>
  ) => {
    const attractionsWithDistance = locations.map(location => {
      const distance = calculateDistance(center.lat, center.lng, location.lat, location.lng);
      return {
        name: location.name,
        category: location.category,
        distance: `${distance.toFixed(1)} km`,
        lat: location.lat,
        lng: location.lng
      };
    });

    attractionsWithDistance.sort((a, b) => 
      parseFloat(a.distance) - parseFloat(b.distance)
    );

    setAttractions(attractionsWithDistance);
  };

  const showDirections = async (destination: { lat: number; lng: number }, name: string) => {
    if (!mapInstanceRef.current || !window.google) {
      toast({
        title: "Error",
        description: "Map is not ready",
        variant: "destructive",
      });
      return;
    }

    const origin = userLocation || mapInstanceRef.current.getCenter();
    const directionsService = new window.google.maps.DirectionsService();

    try {
      const result = await directionsService.route({
        origin: origin,
        destination: destination,
        travelMode: window.google.maps.TravelMode.DRIVING,
      });

      if (result.routes && result.routes[0]) {
        directionsRendererRef.current?.setDirections(result);
        
        const route = result.routes[0];
        const leg = route.legs[0];
        
        setDirections({
          distance: leg.distance?.text || "",
          duration: leg.duration?.text || "",
          steps: leg.steps?.map((step: any) => ({
            instruction: step.instructions,
            distance: step.distance?.text || "",
            duration: step.duration?.text || "",
          })) || [],
        });

        setRouteWaypoints([]);

        toast({
          title: "Route found",
          description: `${name}: ${leg.distance?.text}, ${leg.duration?.text}`,
        });
      }
    } catch (error) {
      toast({
        title: "Route error",
        description: "Could not find route to this location",
        variant: "destructive",
      });
    }
  };

  const handleRouteSearch = async (source: string, destination: string, categories: string[]) => {
    if (!window.google || !mapInstanceRef.current) {
      toast({
        title: "Please wait",
        description: "Map is still loading",
      });
      return;
    }

    const geocoder = new window.google.maps.Geocoder();

    try {
      // Geocode source and destination
      const [sourceResult, destResult] = await Promise.all([
        geocoder.geocode({ address: source }),
        geocoder.geocode({ address: destination }),
      ]);

      if (!sourceResult.results[0] || !destResult.results[0]) {
        toast({
          title: "Location not found",
          description: "Could not find one or both locations",
          variant: "destructive",
        });
        return;
      }

      const sourceLocation = sourceResult.results[0].geometry.location;
      const destLocation = destResult.results[0].geometry.location;

      // Get initial route to extract path
      const directionsService = new window.google.maps.DirectionsService();
      const initialRoute = await directionsService.route({
        origin: sourceLocation,
        destination: destLocation,
        travelMode: window.google.maps.TravelMode.DRIVING,
      });

      if (!initialRoute.routes || !initialRoute.routes[0]) {
        toast({
          title: "Route error",
          description: "Could not find a route",
          variant: "destructive",
        });
        return;
      }

      // Extract route path points
      const routePath = initialRoute.routes[0].overview_path.map((point: any) => ({
        lat: point.lat(),
        lng: point.lng(),
      }));

      // Find attractions along the route
      const attractionsAlongRoute = findAttractionsAlongRoute(
        routePath,
        attractionLocations,
        categories,
        2, // 2km from route
        5  // max 5 waypoints
      );

      if (attractionsAlongRoute.length === 0) {
        // No attractions found, show direct route
        directionsRendererRef.current?.setDirections(initialRoute);
        
        const leg = initialRoute.routes[0].legs[0];
        setDirections({
          distance: leg.distance?.text || "",
          duration: leg.duration?.text || "",
          steps: leg.steps?.map((step: any) => ({
            instruction: step.instructions,
            distance: step.distance?.text || "",
            duration: step.duration?.text || "",
          })) || [],
        });
        setRouteWaypoints([]);

        toast({
          title: "Route found",
          description: "No attractions found along this route",
        });
        return;
      }

      // Create route with waypoints
      const waypoints = attractionsAlongRoute.map((attraction) => ({
        location: new window.google.maps.LatLng(attraction.lat, attraction.lng),
        stopover: true,
      }));

      const waypointRoute = await directionsService.route({
        origin: sourceLocation,
        destination: destLocation,
        waypoints: waypoints,
        optimizeWaypoints: true,
        travelMode: window.google.maps.TravelMode.DRIVING,
      });

      if (waypointRoute.routes && waypointRoute.routes[0]) {
        directionsRendererRef.current?.setDirections(waypointRoute);
        
        const route = waypointRoute.routes[0];
        const totalDistance = route.legs.reduce((sum, leg) => sum + (leg.distance?.value || 0), 0) / 1000;
        const totalDuration = route.legs.reduce((sum, leg) => sum + (leg.duration?.value || 0), 0) / 60;

        // Collect all steps from all legs
        const allSteps = route.legs.flatMap((leg: any) =>
          leg.steps?.map((step: any) => ({
            instruction: step.instructions,
            distance: step.distance?.text || "",
            duration: step.duration?.text || "",
          })) || []
        );

        setDirections({
          distance: `${totalDistance.toFixed(1)} km`,
          duration: `${Math.round(totalDuration)} mins`,
          steps: allSteps,
        });

        setRouteWaypoints(
          attractionsAlongRoute.map((attr) => ({
            name: attr.name,
            category: attr.category,
          }))
        );

        toast({
          title: "Route with attractions found",
          description: `Found ${attractionsAlongRoute.length} stops along your route`,
        });
      }
    } catch (error) {
      console.error("Route search error:", error);
      toast({
        title: "Error",
        description: "Failed to plan route. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Search error",
        description: "Please enter a location to search",
        variant: "destructive",
      });
      return;
    }

    if (!window.google || !mapInstanceRef.current) {
      toast({
        title: "Please wait",
        description: "Map is still loading, please try again",
      });
      return;
    }

    const service = new window.google.maps.places.PlacesService(mapInstanceRef.current);
    const request = {
      query: searchQuery,
      fields: ["name", "geometry"],
    };

    service.findPlaceFromQuery(request, (results: any, status: any) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK && results && results[0]) {
        const place = results[0];
        if (place.geometry?.location) {
          mapInstanceRef.current?.setCenter(place.geometry.location);
          mapInstanceRef.current?.setZoom(15);
          toast({
            title: "Location found",
            description: place.name,
          });
        }
      } else {
        toast({
          title: "Not found",
          description: "Location not found",
          variant: "destructive",
        });
      }
    });
  };

  const getUserLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newUserLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          
          setUserLocation(newUserLocation);
          
          if (mapInstanceRef.current) {
            mapInstanceRef.current.setCenter(newUserLocation);
            mapInstanceRef.current.setZoom(14);
            
            new window.google.maps.Marker({
              position: newUserLocation,
              map: mapInstanceRef.current,
              title: "Your Location",
              icon: {
                path: window.google.maps.SymbolPath.CIRCLE,
                scale: 8,
                fillColor: "hsl(var(--primary))",
                fillOpacity: 1,
                strokeColor: "#fff",
                strokeWeight: 2,
              },
            });
            
            updateAttractionsList(newUserLocation, attractionLocations);
            
            toast({
              title: "Location found",
              description: "Distances updated based on your location",
            });
          }
        },
        (error) => {
          toast({
            title: "Location error",
            description: "Unable to access your location. Please enable location services.",
            variant: "destructive",
          });
        }
      );
    } else {
      toast({
        title: "Not supported",
        description: "Geolocation is not supported by your browser",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Explore Hyderabad</h1>
          <p className="text-muted-foreground">
            Discover attractions, restaurants, and hidden gems across the city
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex gap-2 mb-4">
                  <Input
                    placeholder="Search for places..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    className="flex-1"
                  />
                  <Button onClick={handleSearch} size="icon">
                    <Search className="h-4 w-4" />
                  </Button>
                  <Button onClick={getUserLocation} variant="secondary" size="icon">
                    <Navigation className="h-4 w-4" />
                  </Button>
                </div>
                <div ref={mapRef} className="w-full h-[600px] rounded-lg overflow-hidden" />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Tabs defaultValue="nearby" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="nearby">Nearby</TabsTrigger>
                <TabsTrigger value="route">Route Plan</TabsTrigger>
              </TabsList>
              
              <TabsContent value="nearby" className="mt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold">Nearby Places</h2>
                  <Badge variant="secondary">{attractions.length}</Badge>
                </div>
                
                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  {attractions.length === 0 ? (
                    <Card>
                      <CardContent className="p-6 text-center">
                        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">Loading attractions...</p>
                      </CardContent>
                    </Card>
                  ) : (
                    attractions.map((attraction) => (
                      <Card
                        key={attraction.name}
                        className="cursor-pointer hover:bg-accent transition-colors"
                        onClick={() => {
                          showDirections({ lat: attraction.lat, lng: attraction.lng }, attraction.name);
                        }}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h3 className="font-semibold mb-1">{attraction.name}</h3>
                              <Badge variant="secondary" className="text-xs">
                                {attraction.category}
                              </Badge>
                            </div>
                            <div className="text-right ml-2">
                              <p className="text-sm font-medium">{attraction.distance}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>

                {directions && (
                  <div className="mt-4">
                    <DirectionsPanel directions={directions} waypoints={routeWaypoints} />
                  </div>
                )}
              </TabsContent>

              <TabsContent value="route" className="mt-4 space-y-4">
                <RoutePanel onRouteSearch={handleRouteSearch} userLocation={userLocation} />
                
                {directions && routeWaypoints.length > 0 && (
                  <DirectionsPanel directions={directions} waypoints={routeWaypoints} />
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;
