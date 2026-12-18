interface Attraction {
  name: string;
  lat: number;
  lng: number;
  category: string;
}

interface RoutePoint {
  lat: number;
  lng: number;
}

// Calculate distance from a point to a line segment
const pointToLineDistance = (
  point: RoutePoint,
  lineStart: RoutePoint,
  lineEnd: RoutePoint
): number => {
  const A = point.lat - lineStart.lat;
  const B = point.lng - lineStart.lng;
  const C = lineEnd.lat - lineStart.lat;
  const D = lineEnd.lng - lineStart.lng;

  const dot = A * C + B * D;
  const lenSq = C * C + D * D;
  let param = -1;

  if (lenSq !== 0) param = dot / lenSq;

  let xx, yy;

  if (param < 0) {
    xx = lineStart.lat;
    yy = lineStart.lng;
  } else if (param > 1) {
    xx = lineEnd.lat;
    yy = lineEnd.lng;
  } else {
    xx = lineStart.lat + param * C;
    yy = lineStart.lng + param * D;
  }

  const dx = point.lat - xx;
  const dy = point.lng - yy;
  
  return Math.sqrt(dx * dx + dy * dy);
};

// Find attractions near the route path
export const findAttractionsAlongRoute = (
  routePath: RoutePoint[],
  allAttractions: Attraction[],
  selectedCategories: string[],
  maxDistanceKm: number = 2, // Maximum distance from route in km
  maxAttractions: number = 5 // Maximum number of waypoints to return
): Attraction[] => {
  if (routePath.length < 2) return [];

  const attractionsNearRoute: Array<{ attraction: Attraction; distance: number; segmentIndex: number }> = [];

  // Filter by selected categories first
  const filteredAttractions = allAttractions.filter((attr) =>
    selectedCategories.includes(attr.category)
  );

  // For each attraction, find its minimum distance to any segment of the route
  filteredAttractions.forEach((attraction) => {
    let minDistance = Infinity;
    let closestSegmentIndex = 0;

    for (let i = 0; i < routePath.length - 1; i++) {
      const distance = pointToLineDistance(
        { lat: attraction.lat, lng: attraction.lng },
        routePath[i],
        routePath[i + 1]
      );

      if (distance < minDistance) {
        minDistance = distance;
        closestSegmentIndex = i;
      }
    }

    // Convert to approximate km (very rough approximation)
    const distanceKm = minDistance * 111; // 1 degree ≈ 111 km

    if (distanceKm <= maxDistanceKm) {
      attractionsNearRoute.push({
        attraction,
        distance: distanceKm,
        segmentIndex: closestSegmentIndex,
      });
    }
  });

  // Sort by segment index (order along route) then by distance
  attractionsNearRoute.sort((a, b) => {
    if (a.segmentIndex !== b.segmentIndex) {
      return a.segmentIndex - b.segmentIndex;
    }
    return a.distance - b.distance;
  });

  // Select diverse attractions (not all from same segment)
  const selectedAttractions: Attraction[] = [];
  const segmentsUsed = new Set<number>();

  // First pass: one attraction per segment
  for (const item of attractionsNearRoute) {
    if (selectedAttractions.length >= maxAttractions) break;
    if (!segmentsUsed.has(item.segmentIndex)) {
      selectedAttractions.push(item.attraction);
      segmentsUsed.add(item.segmentIndex);
    }
  }

  // Second pass: fill remaining slots with closest attractions
  if (selectedAttractions.length < maxAttractions) {
    for (const item of attractionsNearRoute) {
      if (selectedAttractions.length >= maxAttractions) break;
      if (!selectedAttractions.includes(item.attraction)) {
        selectedAttractions.push(item.attraction);
      }
    }
  }

  return selectedAttractions;
};
