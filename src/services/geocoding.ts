// Nominatim OpenStreetMap Geocoding API client

export interface GeocodingResult {
  place_id: number;
  licence: string;
  osm_type: string;
  osm_id: number;
  boundingbox: string[];
  lat: string;
  lon: string;
  display_name: string;
  class: string;
  type: string;
  importance: number;
  address?: {
    city?: string;
    town?: string;
    village?: string;
    municipality?: string;
    county?: string;
    state?: string;
    country?: string;
    country_code?: string;
    postcode?: string;
  };
}

export interface ParsedLocation {
  lat: number;
  lng: number;
  displayName: string;
  city: string;
  country: string;
  countryCode: string;
  state?: string;
}

const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org';
const USER_AGENT = 'SunriseExplorer/1.0 (https://github.com/sunrise-explorer)';

// Rate limiting: Nominatim allows 1 request per second
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 1100; // 1.1 seconds to be safe

const waitForRateLimit = async (): Promise<void> => {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;
  
  if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
    await new Promise(resolve => 
      setTimeout(resolve, MIN_REQUEST_INTERVAL - timeSinceLastRequest)
    );
  }
  
  lastRequestTime = Date.now();
};

/**
 * Search for locations by query string
 */
export const searchLocations = async (
  query: string,
  limit: number = 5
): Promise<GeocodingResult[]> => {
  if (!query || query.trim().length < 2) {
    return [];
  }
  
  await waitForRateLimit();
  
  try {
    const params = new URLSearchParams({
      q: query,
      format: 'json',
      addressdetails: '1',
      limit: limit.toString(),
      'accept-language': 'en',
    });
    
    const response = await fetch(`${NOMINATIM_BASE_URL}/search?${params}`, {
      headers: {
        'User-Agent': USER_AGENT,
      },
    });
    
    if (!response.ok) {
      throw new Error(`Geocoding request failed: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Geocoding error:', error);
    return [];
  }
};

/**
 * Search for a specific location with city, country, and optional postcode
 */
export const searchLocation = async (
  city: string,
  country: string,
  postcode?: string
): Promise<GeocodingResult[]> => {
  const queryParts = [city, country];
  if (postcode) {
    queryParts.unshift(postcode);
  }
  
  return searchLocations(queryParts.join(', '));
};

/**
 * Search cities within a specific country
 */
export const searchCitiesInCountry = async (
  cityQuery: string,
  countryCode: string,
  limit: number = 8
): Promise<GeocodingResult[]> => {
  if (!cityQuery || cityQuery.trim().length < 2) {
    return [];
  }
  
  await waitForRateLimit();
  
  try {
    const params = new URLSearchParams({
      q: cityQuery,
      format: 'json',
      addressdetails: '1',
      limit: limit.toString(),
      countrycodes: countryCode.toLowerCase(),
      'accept-language': 'en',
    });
    
    const response = await fetch(`${NOMINATIM_BASE_URL}/search?${params}`, {
      headers: {
        'User-Agent': USER_AGENT,
      },
    });
    
    if (!response.ok) {
      throw new Error(`Geocoding request failed: ${response.status}`);
    }
    
    const results: GeocodingResult[] = await response.json();
    
    // Filter to prioritize cities/towns/villages
    return results.filter(r => 
      ['city', 'town', 'village', 'municipality', 'administrative'].includes(r.type) ||
      r.class === 'place'
    );
  } catch (error) {
    console.error('City search error:', error);
    return [];
  }
};

/**
 * Reverse geocode coordinates to get location name
 */
export const reverseGeocode = async (
  lat: number,
  lng: number
): Promise<GeocodingResult | null> => {
  await waitForRateLimit();
  
  try {
    const params = new URLSearchParams({
      lat: lat.toString(),
      lon: lng.toString(),
      format: 'json',
      addressdetails: '1',
      'accept-language': 'en',
    });
    
    const response = await fetch(`${NOMINATIM_BASE_URL}/reverse?${params}`, {
      headers: {
        'User-Agent': USER_AGENT,
      },
    });
    
    if (!response.ok) {
      throw new Error(`Reverse geocoding request failed: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Reverse geocoding error:', error);
    return null;
  }
};

/**
 * Parse a geocoding result into a clean location object
 */
export const parseGeocodingResult = (result: GeocodingResult): ParsedLocation => {
  const address = result.address || {};
  
  // Get the city name from various possible fields
  const city = 
    address.city || 
    address.town || 
    address.village || 
    address.municipality ||
    result.display_name.split(',')[0].trim();
  
  const country = address.country || 'Unknown';
  const countryCode = (address.country_code || '').toUpperCase();
  const state = address.state || address.county;
  
  return {
    lat: parseFloat(result.lat),
    lng: parseFloat(result.lon),
    displayName: result.display_name,
    city,
    country,
    countryCode,
    state,
  };
};

/**
 * Format a geocoding result for display in autocomplete
 */
export const formatLocationForDisplay = (result: GeocodingResult): string => {
  const address = result.address || {};
  
  const parts: string[] = [];
  
  // City/town name
  const placeName = 
    address.city || 
    address.town || 
    address.village || 
    address.municipality ||
    result.display_name.split(',')[0].trim();
  
  parts.push(placeName);
  
  // State/region if available
  if (address.state) {
    parts.push(address.state);
  } else if (address.county) {
    parts.push(address.county);
  }
  
  // Country
  if (address.country) {
    parts.push(address.country);
  }
  
  return parts.join(', ');
};
