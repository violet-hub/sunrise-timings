// City autocomplete component with debounced search
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useGeocoding } from '../../hooks/useGeocoding';
import type { GeocodingResult } from '../../services/geocoding';

interface CityAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  onSelect: (result: GeocodingResult) => void;
  countryCode?: string;
  placeholder?: string;
  disabled?: boolean;
}

const CityAutocomplete: React.FC<CityAutocompleteProps> = ({
  value,
  onChange,
  onSelect,
  countryCode,
  placeholder = 'Search for a city...',
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const { results, isLoading, searchInCountry, search, formatResult, clearResults } = useGeocoding(300);
  
  // Search when value changes
  useEffect(() => {
    if (value.length >= 2) {
      if (countryCode) {
        searchInCountry(value, countryCode);
      } else {
        search(value);
      }
      setIsOpen(true);
    } else {
      clearResults();
      setIsOpen(false);
    }
  }, [value, countryCode, search, searchInCountry, clearResults]);
  
  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  // Handle keyboard navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!isOpen || results.length === 0) return;
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev => 
          prev < results.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => 
          prev > 0 ? prev - 1 : results.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (results[highlightedIndex]) {
          handleSelect(results[highlightedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        break;
    }
  }, [isOpen, results, highlightedIndex]);
  
  // Handle selection
  const handleSelect = (result: GeocodingResult) => {
    onChange(formatResult(result));
    onSelect(result);
    setIsOpen(false);
    clearResults();
  };
  
  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
    setHighlightedIndex(0);
  };
  
  return (
    <div className="relative w-full">
      <label className="block text-sm font-medium text-text-secondary mb-2">
        City
      </label>
      
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleInputChange}
          onFocus={() => results.length > 0 && setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className="input-field pr-10"
          autoComplete="off"
        />
        
        {/* Loading indicator */}
        {isLoading && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <div className="w-5 h-5 border-2 border-text-secondary/30 border-t-sunrise-orange rounded-full animate-spin" />
          </div>
        )}
        
        {/* Search icon */}
        {!isLoading && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary">
            <svg 
              className="w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
              />
            </svg>
          </div>
        )}
      </div>
      
      {/* Dropdown results */}
      {isOpen && results.length > 0 && (
        <div 
          ref={dropdownRef}
          className="absolute z-50 w-full mt-2 py-2 glass-panel max-h-64 overflow-y-auto"
        >
          {results.map((result, index) => (
            <button
              key={result.place_id}
              onClick={() => handleSelect(result)}
              onMouseEnter={() => setHighlightedIndex(index)}
              className={`w-full px-4 py-3 text-left transition-colors ${
                index === highlightedIndex 
                  ? 'bg-sunrise-orange/20 text-white' 
                  : 'text-text-secondary hover:bg-white/5'
              }`}
            >
              <div className="font-medium text-sm">
                {formatResult(result)}
              </div>
              {result.address?.state && result.address.state !== formatResult(result).split(', ')[0] && (
                <div className="text-xs text-text-secondary mt-0.5 opacity-70">
                  {result.address.state}
                </div>
              )}
            </button>
          ))}
        </div>
      )}
      
      {/* No results message */}
      {isOpen && !isLoading && value.length >= 2 && results.length === 0 && (
        <div className="absolute z-50 w-full mt-2 py-4 px-4 glass-panel text-center text-text-secondary text-sm">
          No cities found. Try a different search.
        </div>
      )}
    </div>
  );
};

export default CityAutocomplete;
