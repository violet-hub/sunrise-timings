// Main location form component
import React, { useState, useCallback } from 'react';
import CountrySelect from './CountrySelect';
import CityAutocomplete from './CityAutocomplete';
import { type Country } from '../../utils/countries';
import { parseGeocodingResult, type GeocodingResult } from '../../services/geocoding';

export interface LocationData {
  lat: number;
  lng: number;
  city: string;
  country: string;
  countryCode: string;
  postcode?: string;
}

interface LocationFormProps {
  onSubmit: (location: LocationData) => void;
  isLoading?: boolean;
  disabled?: boolean;
}

const LocationForm: React.FC<LocationFormProps> = ({
  onSubmit,
  isLoading = false,
  disabled = false,
}) => {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [cityValue, setCityValue] = useState('');
  const [selectedCity, setSelectedCity] = useState<GeocodingResult | null>(null);
  const [postcode, setPostcode] = useState('');
  
  // Handle country selection
  const handleCountryChange = useCallback((country: Country | null) => {
    setSelectedCountry(country);
    // Reset city when country changes
    setCityValue('');
    setSelectedCity(null);
  }, []);
  
  // Handle city selection from autocomplete
  const handleCitySelect = useCallback((result: GeocodingResult) => {
    setSelectedCity(result);
  }, []);
  
  // Handle form submission
  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedCity) return;
    
    const parsed = parseGeocodingResult(selectedCity);
    
    onSubmit({
      lat: parsed.lat,
      lng: parsed.lng,
      city: parsed.city,
      country: parsed.country,
      countryCode: parsed.countryCode,
      postcode: postcode || undefined,
    });
  }, [selectedCity, postcode, onSubmit]);
  
  // Check if form is valid
  const isValid = selectedCity !== null;
  
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Country selector */}
      <CountrySelect
        value={selectedCountry}
        onChange={handleCountryChange}
        disabled={disabled}
      />
      
      {/* City autocomplete */}
      <CityAutocomplete
        value={cityValue}
        onChange={setCityValue}
        onSelect={handleCitySelect}
        countryCode={selectedCountry?.code}
        disabled={disabled}
        placeholder={selectedCountry ? `Search cities in ${selectedCountry.name}...` : 'Select a country first, or search globally...'}
      />
      
      {/* Postcode input (optional) */}
      <div className="w-full">
        <label className="block text-sm font-medium text-text-secondary mb-2">
          Postcode <span className="text-text-secondary/50">(optional)</span>
        </label>
        <input
          type="text"
          value={postcode}
          onChange={(e) => setPostcode(e.target.value)}
          placeholder="Enter postcode for precision..."
          disabled={disabled}
          className="input-field"
        />
        <p className="mt-1.5 text-xs text-text-secondary/60">
          Adding a postcode helps pinpoint the exact location
        </p>
      </div>
      
      {/* Submit button */}
      <button
        type="submit"
        disabled={!isValid || isLoading || disabled}
        className={`
          w-full py-4 px-6 rounded-xl font-display font-semibold text-lg
          transition-all duration-300 ease-out
          ${isValid && !isLoading && !disabled
            ? 'btn-primary hover:scale-[1.02] animate-pulse-glow'
            : 'bg-deep-space text-text-secondary cursor-not-allowed opacity-60'
          }
        `}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-3">
            <div className="w-5 h-5 border-2 border-cosmic-black/30 border-t-cosmic-black rounded-full animate-spin" />
            Finding Sunrise...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/>
            </svg>
            Find Sunrise
          </span>
        )}
      </button>
      
      {/* Helper text */}
      {!isValid && cityValue.length > 0 && (
        <p className="text-sm text-dawn-pink text-center animate-pulse">
          Select a city from the suggestions above
        </p>
      )}
    </form>
  );
};

export default LocationForm;
