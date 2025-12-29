import { useState, useCallback, useEffect } from 'react';
import SunriseGlobe, { type Location, type SavedLocation } from './components/Globe/SunriseGlobe';
import LocationForm, { type LocationData } from './components/Controls/LocationForm';
import SunriseCard from './components/InfoPanel/SunriseCard';
import MotivationalQuote from './components/Inspiration/MotivationalQuote';
import SurpriseButton from './components/Inspiration/SurpriseButton';
import ScenicSpots from './components/InfoPanel/ScenicSpots';
import { useSunrise } from './hooks/useSunrise';
import { getCountryByCode, continentByCountry, type SurpriseDestination } from './utils/countries';
import './styles/globals.css';

function App() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [locationData, setLocationData] = useState<LocationData | null>(null);
  const [savedLocations, setSavedLocations] = useState<SavedLocation[]>([]);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  
  // Get sun data for selected location
  const {
    sunTimes,
    daylightInfo,
    polarInfo,
    moonInfo,
    isLoading: isSunDataLoading,
  } = useSunrise(
    selectedLocation?.lat || null,
    selectedLocation?.lng || null
  );
  
  // Load saved locations from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('sunriseLocations');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSavedLocations(parsed.map((loc: SavedLocation) => ({
          ...loc,
          savedAt: new Date(loc.savedAt),
        })));
      } catch (e) {
        console.error('Failed to parse saved locations:', e);
      }
    }
  }, []);
  
  // Calculate journey statistics
  const journeyStats = {
    visitedCount: savedLocations.length,
    continentsVisited: new Set(
      savedLocations
        .map(loc => {
          const country = getCountryByCode(loc.country || '');
          return country ? continentByCountry[country.code] : null;
        })
        .filter(Boolean)
    ).size,
  };
  
  // Handle location form submission
  const handleLocationSubmit = useCallback((location: LocationData) => {
    setIsLoadingLocation(true);
    
    // Simulate brief loading for UX
    setTimeout(() => {
      setSelectedLocation({
        lat: location.lat,
        lng: location.lng,
        city: location.city,
        country: location.country,
      });
      setLocationData(location);
      setIsLoadingLocation(false);
    }, 500);
  }, []);
  
  // Handle surprise destination
  const handleSurpriseDestination = useCallback((destination: SurpriseDestination) => {
    setIsLoadingLocation(true);
    
    setTimeout(() => {
      setSelectedLocation({
        lat: destination.lat,
        lng: destination.lng,
        city: destination.city,
        country: destination.country,
      });
      setLocationData({
        lat: destination.lat,
        lng: destination.lng,
        city: destination.city,
        country: destination.country,
        countryCode: destination.countryCode,
      });
      setIsLoadingLocation(false);
    }, 500);
  }, []);
  
  // Handle save location
  const handleSaveLocation = useCallback(() => {
    if (!selectedLocation || !locationData) return;
    
    const newLocation: SavedLocation = {
      id: `${locationData.lat}-${locationData.lng}-${Date.now()}`,
      lat: locationData.lat,
      lng: locationData.lng,
      city: locationData.city,
      country: locationData.country,
      savedAt: new Date(),
    };
    
    const updated = [...savedLocations, newLocation];
    setSavedLocations(updated);
    localStorage.setItem('sunriseLocations', JSON.stringify(updated));
  }, [selectedLocation, locationData, savedLocations]);
  
  // Handle share location
  const handleShareLocation = useCallback(() => {
    if (!selectedLocation || !locationData) return;
    
    const shareText = `Check out the sunrise in ${locationData.city}, ${locationData.country}!`;
    const shareUrl = `${window.location.origin}?lat=${locationData.lat}&lng=${locationData.lng}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Sunrise Explorer',
        text: shareText,
        url: shareUrl,
      }).catch(() => {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(shareUrl);
        alert('Link copied to clipboard!');
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert('Link copied to clipboard!');
    }
  }, [selectedLocation, locationData]);
  
  // Check if current location is saved
  const isCurrentLocationSaved = selectedLocation && savedLocations.some(
    loc => Math.abs(loc.lat - selectedLocation.lat) < 0.01 && 
           Math.abs(loc.lng - selectedLocation.lng) < 0.01
  );
  
  return (
    <div className="relative w-full h-screen overflow-hidden bg-cosmic-black">
      {/* Animated stars background */}
      <div className="stars-bg" />
      
      {/* Main layout */}
      <div className="relative z-10 w-full h-full flex">
        {/* Left Panel - Controls */}
        <div className="w-[420px] h-full overflow-y-auto p-6 space-y-6 flex-shrink-0" style={{ background: 'rgba(26, 26, 46, 0.95)', backdropFilter: 'blur(10px)', borderRight: '1px solid rgba(255, 107, 53, 0.2)' }}>
          {/* App title */}
          <div>
            <h1 className="text-4xl font-display font-bold text-white mb-2 text-glow">
              ☀️ Sunrise Explorer
            </h1>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Experience the magic of sunrises around the world
            </p>
          </div>
          
          {/* Location form */}
          <LocationForm
            onSubmit={handleLocationSubmit}
            isLoading={isLoadingLocation}
          />
          
          {/* Surprise button */}
          <SurpriseButton
            onSelectDestination={handleSurpriseDestination}
            disabled={isLoadingLocation}
          />
          
          {/* Motivational quote */}
          <MotivationalQuote
            visitedCount={journeyStats.visitedCount}
            totalCountries={195}
          />
        </div>
        
        {/* Center - Globe */}
        <div className="flex-1 relative min-w-0">
          <SunriseGlobe
            selectedLocation={selectedLocation}
            savedLocations={savedLocations}
          />
          
          {/* Loading overlay */}
          {(isLoadingLocation || isSunDataLoading) && (
            <div className="absolute inset-0 bg-cosmic-black/50 backdrop-blur-sm flex items-center justify-center z-20">
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 border-4 border-sunrise-orange/20 border-t-sunrise-orange rounded-full animate-spin" />
                <p className="text-white font-display text-lg animate-pulse">
                  Calculating sunrise times...
                </p>
              </div>
            </div>
          )}
        </div>
        
        {/* Right Panel - Info */}
        {selectedLocation && locationData && (
          <div className="w-[420px] h-full overflow-y-auto p-6 space-y-6 flex-shrink-0" style={{ background: 'rgba(26, 26, 46, 0.98)', backdropFilter: 'blur(10px)', borderLeft: '1px solid rgba(255, 107, 53, 0.2)' }}>
            {sunTimes && daylightInfo ? (
              <>
                {/* Quick sunrise display */}
                <div className="glass-panel p-6 text-center">
                  <h2 className="text-2xl font-bold text-white mb-4">
                    {locationData.city}, {locationData.country}
                  </h2>
                  <div className="text-sm mb-2" style={{ color: 'var(--sunrise-orange)' }}>☀️ SUNRISE</div>
                  <div className="text-6xl font-bold text-white mb-4" style={{ color: 'var(--sunrise-orange)' }}>
                    {new Date(sunTimes.sunrise).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <div className="text-sm mb-2" style={{ color: 'var(--golden-yellow)' }}>🌅 SUNSET</div>
                  <div className="text-3xl font-bold text-white">
                    {new Date(sunTimes.sunset).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>

                <SunriseCard
                  location={{
                    city: locationData.city,
                    country: locationData.country,
                    lat: locationData.lat,
                    lng: locationData.lng,
                  }}
                  sunTimes={sunTimes}
                  daylightInfo={daylightInfo}
                  polarInfo={polarInfo}
                  moonInfo={moonInfo || { fraction: 0, phase: 0, phaseName: '🌑 New Moon' }}
                  onSave={handleSaveLocation}
                  onShare={handleShareLocation}
                  isSaved={isCurrentLocationSaved}
                />
                
                {/* Scenic spots for sunrise viewing */}
                <ScenicSpots
                  lat={locationData.lat}
                  lng={locationData.lng}
                  city={locationData.city}
                />
                
                {/* Journey stats */}
                {journeyStats.visitedCount > 0 && (
                  <div className="glass-panel p-4 text-center">
                    <div className="text-2xl mb-2">🗺️</div>
                    <div className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>Your Journey</div>
                    <div className="font-display font-bold text-2xl text-white">
                      {journeyStats.visitedCount} Location{journeyStats.visitedCount > 1 ? 's' : ''}
                    </div>
                    <div className="text-sm" style={{ color: 'var(--golden-yellow)' }}>
                      {journeyStats.continentsVisited} Continent{journeyStats.continentsVisited > 1 ? 's' : ''}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="w-16 h-16 border-4 rounded-full animate-spin mx-auto mb-4" style={{ borderColor: 'rgba(255, 107, 53, 0.2)', borderTopColor: 'var(--sunrise-orange)' }} />
                  <p className="text-white font-display text-lg">Loading sunrise data...</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Welcome message when no location selected */}
      {!selectedLocation && !isLoadingLocation && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <div className="text-center animate-float">
            <div className="text-6xl mb-4">🌍</div>
            <h2 className="text-3xl font-display font-bold text-white mb-2 text-glow">
              Discover Sunrises Worldwide
            </h2>
            <p className="text-text-secondary text-lg">
              Select a location to begin your journey
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
