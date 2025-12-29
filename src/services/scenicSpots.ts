// Service for finding scenic sunrise spots nearby
export interface ScenicSpot {
  name: string;
  type: string;
  distance: number; // in km
  driveTime: number; // in minutes
  lat: number;
  lng: number;
  description: string;
}

const OVERPASS_API = 'https://overpass-api.de/api/interpreter';
const OSRM_API = 'https://router.project-osrm.org/route/v1/driving';

// Scenic spot categories to search for
const SCENIC_CATEGORIES = [
  'tourism=viewpoint',
  'natural=peak',
  'natural=beach',
  'leisure=park',
  'natural=water',
  'natural=bay',
  'tourism=attraction',
  'natural=cliff',
];

export async function findNearbyScenicSpots(
  lat: number,
  lng: number,
  radiusKm: number = 15
): Promise<ScenicSpot[]> {
  try {
    // Build Overpass query to find scenic spots
    const categories = SCENIC_CATEGORIES.join(',');
    const query = `
      [out:json][timeout:25];
      (
        node[${categories.split(',').join('](' + `${lat - radiusKm / 111},${lng - radiusKm / 111},${lat + radiusKm / 111},${lng + radiusKm / 111}` + ');node[')}](${lat - radiusKm / 111},${lng - radiusKm / 111},${lat + radiusKm / 111},${lng + radiusKm / 111});
        way[${categories.split(',').join('](' + `${lat - radiusKm / 111},${lng - radiusKm / 111},${lat + radiusKm / 111},${lng + radiusKm / 111}` + ');way[')}](${lat - radiusKm / 111},${lng - radiusKm / 111},${lat + radiusKm / 111},${lng + radiusKm / 111});
      );
      out center;
    `;

    const response = await fetch(OVERPASS_API, {
      method: 'POST',
      body: query,
    });

    if (!response.ok) {
      throw new Error('Failed to fetch scenic spots');
    }

    const data = await response.json();
    const spots: ScenicSpot[] = [];

    // Process results
    for (const element of data.elements.slice(0, 10)) {
      const spotLat = element.lat || element.center?.lat;
      const spotLng = element.lon || element.center?.lon;

      if (!spotLat || !spotLng) continue;

      // Calculate distance
      const distance = haversineDistance(lat, lng, spotLat, spotLng);

      // Get drive time from OSRM
      const driveTime = await getDriveTime(lat, lng, spotLat, spotLng);

      // Only include spots within 30 minutes drive
      if (driveTime <= 30) {
        const spotType = getSpotType(element.tags);
        spots.push({
          name: element.tags.name || `Scenic ${spotType}`,
          type: spotType,
          distance,
          driveTime,
          lat: spotLat,
          lng: spotLng,
          description: getDescription(element.tags, spotType),
        });
      }
    }

    // Sort by drive time
    return spots.sort((a, b) => a.driveTime - b.driveTime).slice(0, 5);
  } catch (error) {
    console.error('Error finding scenic spots:', error);
    return [];
  }
}

async function getDriveTime(
  fromLat: number,
  fromLng: number,
  toLat: number,
  toLng: number
): Promise<number> {
  try {
    const url = `${OSRM_API}/${fromLng},${fromLat};${toLng},${toLat}?overview=false`;
    const response = await fetch(url);
    
    if (!response.ok) {
      // Fallback: estimate based on distance (40 km/h average)
      const distance = haversineDistance(fromLat, fromLng, toLat, toLng);
      return Math.round((distance / 40) * 60);
    }

    const data = await response.json();
    const durationSeconds = data.routes[0]?.duration || 0;
    return Math.round(durationSeconds / 60);
  } catch (error) {
    // Fallback: estimate based on distance
    const distance = haversineDistance(fromLat, fromLng, toLat, toLng);
    return Math.round((distance / 40) * 60);
  }
}

function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

function getSpotType(tags: any): string {
  if (tags.tourism === 'viewpoint') return 'Viewpoint';
  if (tags.natural === 'peak') return 'Mountain Peak';
  if (tags.natural === 'beach') return 'Beach';
  if (tags.natural === 'cliff') return 'Cliff';
  if (tags.natural === 'bay') return 'Bay';
  if (tags.natural === 'water') return 'Lake/Waterfront';
  if (tags.leisure === 'park') return 'Park';
  return 'Scenic Spot';
}

function getDescription(tags: any, type: string): string {
  const descriptions: Record<string, string> = {
    'Viewpoint': '🏔️ Perfect vantage point for sunrise viewing',
    'Mountain Peak': '⛰️ Elevated view with panoramic sunrise',
    'Beach': '🏖️ Watch the sun rise over the water',
    'Cliff': '🪨 Dramatic clifftop sunrise experience',
    'Bay': '🌊 Coastal sunrise with water views',
    'Lake/Waterfront': '💧 Tranquil waterside sunrise',
    'Park': '🌳 Natural setting for sunrise watching',
    'Scenic Spot': '✨ Beautiful location for sunrise',
  };
  return descriptions[type] || '📍 Great spot to watch the sunrise';
}
