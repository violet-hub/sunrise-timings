// Custom hook for geocoding operations
import { useState, useCallback, useRef, useEffect } from 'react';
import {
  searchLocations,
  searchCitiesInCountry,
  reverseGeocode,
  parseGeocodingResult,
  formatLocationForDisplay,
  type GeocodingResult,
  type ParsedLocation,
} from '../services/geocoding';
import { debounce } from '../utils/animations';

export interface UseGeocodingReturn {
  results: GeocodingResult[];
  isLoading: boolean;
  error: string | null;
  search: (query: string) => void;
  searchInCountry: (cityQuery: string, countryCode: string) => void;
  reverseGeocode: (lat: number, lng: number) => Promise<ParsedLocation | null>;
  clearResults: () => void;
  parseResult: (result: GeocodingResult) => ParsedLocation;
  formatResult: (result: GeocodingResult) => string;
}

export const useGeocoding = (debounceMs: number = 300): UseGeocodingReturn => {
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Create debounced search function
  const debouncedSearchRef = useRef<((query: string) => void) | null>(null);
  const debouncedSearchCountryRef = useRef<((cityQuery: string, countryCode: string) => void) | null>(null);
  
  // Initialize debounced functions
  useEffect(() => {
    debouncedSearchRef.current = debounce(async (query: string) => {
      if (!query || query.trim().length < 2) {
        setResults([]);
        setIsLoading(false);
        return;
      }
      
      try {
        const searchResults = await searchLocations(query);
        setResults(searchResults);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Search failed');
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, debounceMs);
    
    debouncedSearchCountryRef.current = debounce(async (cityQuery: string, countryCode: string) => {
      if (!cityQuery || cityQuery.trim().length < 2) {
        setResults([]);
        setIsLoading(false);
        return;
      }
      
      try {
        const searchResults = await searchCitiesInCountry(cityQuery, countryCode);
        setResults(searchResults);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Search failed');
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, debounceMs);
  }, [debounceMs]);
  
  const search = useCallback((query: string) => {
    setIsLoading(true);
    setError(null);
    debouncedSearchRef.current?.(query);
  }, []);
  
  const searchInCountry = useCallback((cityQuery: string, countryCode: string) => {
    setIsLoading(true);
    setError(null);
    debouncedSearchCountryRef.current?.(cityQuery, countryCode);
  }, []);
  
  const reverseGeocodeLocation = useCallback(async (lat: number, lng: number): Promise<ParsedLocation | null> => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await reverseGeocode(lat, lng);
      if (result) {
        return parseGeocodingResult(result);
      }
      return null;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Reverse geocoding failed');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const clearResults = useCallback(() => {
    setResults([]);
    setError(null);
  }, []);
  
  return {
    results,
    isLoading,
    error,
    search,
    searchInCountry,
    reverseGeocode: reverseGeocodeLocation,
    clearResults,
    parseResult: parseGeocodingResult,
    formatResult: formatLocationForDisplay,
  };
};

export default useGeocoding;
